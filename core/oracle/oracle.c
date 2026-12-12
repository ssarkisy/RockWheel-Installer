/*
 * RockWheel Installer: the oracle for the bootloader writer's test.
 *
 *     ORACLE_SECTOR_SIZE=2048 oracle <image file> <bootloader.ipod>
 *     ORACLE_SECTOR_SIZE=2048 oracle <image file> --delete
 *
 * Runs ipodpatcher's own add_bootloader() on an image file, with the calls
 * main.c makes for `ipodpatcher <disk> --add-bootloader <file>`: the buffer,
 * the partition table, the directory, the model, the reopen for writing,
 * then add_bootloader(), or delete_bootloader() for `--delete`, as
 * `ipodpatcher <disk> --delete-bootloader` makes it. The XML device information and the RAM size need a
 * device and are left out; add_bootloader() doesn't use them.
 *
 * Exit codes: 0 written; main.c's codes for its refusals; 20 and up for the
 * steps main.c reports without a code of its own.
 *
 * GPL-2.0-or-later.
 */

#include <stdio.h>
#include <string.h>

#include "ipodio.h"
#include "ipodpatcher.h"

int main(int argc, char** argv)
{
    struct ipod_t ipod;

    if (argc != 3) {
        fprintf(stderr, "usage: oracle <image> <bootloader.ipod>|--delete\n");
        return IPOD_WRONG_ARGUMENTS;
    }
    memset(&ipod, 0, sizeof(ipod));
    if (ipod_alloc_buffer(&ipod, BUFFER_SIZE) < 0) {
        return 20;
    }
    strncpy(ipod.diskname, argv[1], sizeof(ipod.diskname) - 1);
    if (ipod_open(&ipod, 0) < 0) {
        return IPOD_ACCESS_DENIED;
    }
    if (read_partinfo(&ipod, 0) < 0) {
        return IPOD_PARTITION_ERROR;
    }
    if (ipod.pinfo[0].start == 0) {
        return IPOD_PARTITION_ERROR;
    }
    read_directory(&ipod);
    if (ipod.nimages <= 0) {
        return IPOD_IMAGE_ERROR;
    }
    if (getmodel(&ipod, (ipod.ipod_directory[ipod.ososimage].vers >> 8)) < 0) {
        return 21;
    }
    ipod.ramsize = 0;
    if (ipod.macpod) {
        return 22;
    }
    if (ipod_reopen_rw(&ipod) < 0) {
        return IPOD_CANNOT_REOPEN;
    }
    if (strcmp(argv[2], "--delete") == 0) {
        if (delete_bootloader(&ipod) != 0) {
            return 24;
        }
    } else if (add_bootloader(&ipod, argv[2], FILETYPE_DOT_IPOD) != 0) {
        return 23;
    }
    ipod_close(&ipod);
    return 0;
}
