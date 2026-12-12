/* The few libusb declarations mks5lboot's ipoddfu.c uses, for the DFU
 * oracle's fake device (fake-libusb.c); not libusb */
#ifndef FAKE_LIBUSB_H
#define FAKE_LIBUSB_H
#include <stdint.h>
#define LIBUSB_API_VERSION 0x01000102
#define LIBUSB_SUCCESS 0
#define LIBUSB_ERROR_IO (-1)
#define LIBUSB_ERROR_NOT_SUPPORTED (-12)
typedef struct libusb_context libusb_context;
typedef struct libusb_device libusb_device;
typedef struct libusb_device_handle libusb_device_handle;
struct libusb_device_descriptor {
    uint8_t bLength, bDescriptorType;
    uint16_t bcdUSB;
    uint8_t bDeviceClass, bDeviceSubClass, bDeviceProtocol, bMaxPacketSize0;
    uint16_t idVendor, idProduct, bcdDevice;
    uint8_t iManufacturer, iProduct, iSerialNumber, bNumConfigurations;
};
int libusb_init(libusb_context **ctx);
void libusb_exit(libusb_context *ctx);
long libusb_get_device_list(libusb_context *ctx, libusb_device ***list);
void libusb_free_device_list(libusb_device **list, int unref);
int libusb_get_device_descriptor(libusb_device *dev, struct libusb_device_descriptor *desc);
int libusb_open(libusb_device *dev, libusb_device_handle **h);
void libusb_close(libusb_device_handle *h);
int libusb_set_configuration(libusb_device_handle *h, int c);
int libusb_kernel_driver_active(libusb_device_handle *h, int i);
int libusb_detach_kernel_driver(libusb_device_handle *h, int i);
int libusb_attach_kernel_driver(libusb_device_handle *h, int i);
int libusb_claim_interface(libusb_device_handle *h, int i);
int libusb_release_interface(libusb_device_handle *h, int i);
uint8_t libusb_get_bus_number(libusb_device *dev);
uint8_t libusb_get_device_address(libusb_device *dev);
int libusb_control_transfer(libusb_device_handle *h, uint8_t type, uint8_t req, uint16_t value,
                            uint16_t index, unsigned char *data, uint16_t len, unsigned int timeout);
int libusb_reset_device(libusb_device_handle *h);
const char *libusb_error_name(int code);
#endif
