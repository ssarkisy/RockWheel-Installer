/* The DFU oracle's device: one 05ac:1223 that answers as the classic's ROM
 * (and as rw-core's classic::dfu::mock), every control request written to
 * ORACLE_LOG as Apple's Windows driver frames it (the 8-byte setup, then the
 * data of an OUT request). ORACLE_BUSY_BLOCK=n makes block n's first
 * GETSTATUS say dfuDNBUSY with ORACLE_BUSY_MS. No USB is touched. */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "libusb-1.0/libusb.h"

struct libusb_context { int x; };
struct libusb_device { int x; };
struct libusb_device_handle { int x; };
static struct libusb_context ctx1;
static struct libusb_device dev1;
static struct libusb_device_handle h1;
static libusb_device *list1[2] = { &dev1, NULL };
static FILE *logf;
static int state = 2, busy_pending, manifested;
static long busy_block = -1, busy_ms;

int libusb_init(libusb_context **c) {
    const char *p = getenv("ORACLE_LOG"), *b = getenv("ORACLE_BUSY_BLOCK"), *m = getenv("ORACLE_BUSY_MS");
    logf = p ? fopen(p, "wb") : NULL;
    if (b) busy_block = atol(b);
    if (m) busy_ms = atol(m);
    *c = &ctx1;
    return logf ? 0 : LIBUSB_ERROR_IO;
}
void libusb_exit(libusb_context *c) { (void)c; if (logf) fclose(logf); logf = NULL; }
long libusb_get_device_list(libusb_context *c, libusb_device ***l) { (void)c; *l = list1; return 1; }
void libusb_free_device_list(libusb_device **l, int u) { (void)l; (void)u; }
int libusb_get_device_descriptor(libusb_device *d, struct libusb_device_descriptor *x) {
    (void)d; memset(x, 0, sizeof *x); x->idVendor = 0x05ac; x->idProduct = 0x1223; x->bcdUSB = 0x200; return 0;
}
int libusb_open(libusb_device *d, libusb_device_handle **h) { (void)d; *h = &h1; return 0; }
void libusb_close(libusb_device_handle *h) { (void)h; }
int libusb_set_configuration(libusb_device_handle *h, int c) { (void)h; (void)c; return 0; }
int libusb_kernel_driver_active(libusb_device_handle *h, int i) { (void)h; (void)i; return 0; }
int libusb_detach_kernel_driver(libusb_device_handle *h, int i) { (void)h; (void)i; return 0; }
int libusb_attach_kernel_driver(libusb_device_handle *h, int i) { (void)h; (void)i; return 0; }
int libusb_claim_interface(libusb_device_handle *h, int i) { (void)h; (void)i; return 0; }
int libusb_release_interface(libusb_device_handle *h, int i) { (void)h; (void)i; return 0; }
uint8_t libusb_get_bus_number(libusb_device *d) { (void)d; return 1; }
uint8_t libusb_get_device_address(libusb_device *d) { (void)d; return 2; }
int libusb_reset_device(libusb_device_handle *h) { (void)h; return 0; }
const char *libusb_error_name(int c) { (void)c; return "LIBUSB_ERROR_IO"; }

int libusb_control_transfer(libusb_device_handle *h, uint8_t type, uint8_t req, uint16_t value,
                            uint16_t index, unsigned char *data, uint16_t len, unsigned int timeout) {
    unsigned char setup[8] = { type, req, value & 0xff, value >> 8, index & 0xff, index >> 8, len & 0xff, len >> 8 };
    (void)h; (void)timeout;
    fwrite(setup, 1, 8, logf);
    if (!(type & 0x80) && len) fwrite(data, 1, len, logf);
    fflush(logf);
    if (type == 0xa1 && req == 5) { data[0] = (unsigned char)state; return 1; }
    if (type == 0x21 && req == 1) {
        if (len == 0) state = 6;
        else { state = 3; busy_pending = (value == busy_block); }
        return len;
    }
    if (type == 0xa1 && req == 3) {
        unsigned st, poll = 0;
        if (manifested) return LIBUSB_ERROR_IO;
        if (busy_pending) { busy_pending = 0; st = 4; poll = (unsigned)busy_ms; }
        else if (state == 3) st = 5;
        else if (state == 6) { manifested = 1; st = 7; poll = 1000; }
        else st = (unsigned)state;
        if (st != 4) state = (int)st;
        memset(data, 0, 6);
        data[1] = poll & 0xff; data[2] = (poll >> 8) & 0xff; data[3] = (poll >> 16) & 0xff; data[4] = (unsigned char)st;
        return 6;
    }
    return LIBUSB_ERROR_IO;
}
