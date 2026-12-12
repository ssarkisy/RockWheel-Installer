/* The DFU oracle: mks5lboot's own ipoddfu_send() on an image file, against
 * fake-libusb.c's device */
#include <stdio.h>
#include <stdlib.h>
#include "mks5lboot.h"

int main(int argc, char **argv) {
    static unsigned char buf[0x20000];
    char err[256] = "";
    FILE *f = argc > 1 ? fopen(argv[1], "rb") : NULL;
    if (!f) return 2;
    size_t n = fread(buf, 1, sizeof buf, f);
    fclose(f);
    if (!ipoddfu_send(0x1223, buf, (int)n, err, sizeof err)) {
        fprintf(stderr, "%s\n", err);
        return 1;
    }
    return 0;
}
