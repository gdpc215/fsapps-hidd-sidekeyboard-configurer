DEVICE PROTOCOL SPECIFICATION
=============================

Transport
---------
Interface: USB HID
Report ID: 0x00
Packet Size: 64 bytes
Endian: Little-endian
Polling: Interrupt

All packets are fixed-length (64 bytes).

------------------------------------

GENERAL PACKET FORMAT
---------------------
Byte 0  : Command
Byte 1  : Subcommand
Byte 2  : Group
Byte 3  : Offset LSB
Byte 4  : Offset MSB
Byte 5-7: Reserved
Byte 8+ : Payload (max 56 bytes)

------------------------------------

READ COMMANDS
-------------

Read Block Request
Command:    0x06
Subcommand: 0x08

Host → Device
06 08 GG OO OO 00 00 00 [padding]

GG = memory group
OO = offset

Device → Host Response
AA TT GG OO OO [data...]

TT = response type

------------------------------------

WRITE COMMANDS
--------------

Write Keymap Block
Command:    0x06
Subcommand: 0x0B
Group:      0x3A

06 0B 3A OO OO 00 00 00 [56 bytes]

------------------------------------

Write Lighting Block
Command:    0x06
Subcommand: 0x14
Group:      0x3A

06 14 3A OO OO 00 00 00 [56 bytes]

------------------------------------

FINALIZE / COMMIT
-----------------
Command:    0x06
Subcommand: 0x16

------------------------------------

RESPONSE TYPES
--------------
0x07 : Keymap data
0x13 : Lighting data
0x0C : Reserved / empty blocks

------------------------------------

MEMORY MAP
----------
Group 0x3A:
  - Keymap
  - Macros
  - Profiles

Group 0x38:
  - Lighting tables
  - Effects
  - Per-key RGB

------------------------------------

KEYMAP FORMAT
-------------
4 bytes per key:
  Byte 0: Usage Page
  Byte 1: Usage
  Byte 2: Reserved
  Byte 3: Reserved

------------------------------------

LIGHTING FORMAT
---------------
3 bytes per key:
  Byte 0: Red
  Byte 1: Green
  Byte 2: Blue

------------------------------------

TIMING
------
Minimum delay between packets: ~4 ms
Writes must follow reads
Commit required to persist

------------------------------------

NOTES
-----
- Device stores configuration internally
- Host must page memory in 0x38 byte strides
- Responses may be silent for writes
- Ordering is significant
