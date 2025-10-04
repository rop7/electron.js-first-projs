#!/bin/bash

HERE=$(dirname $(readlink -f $0))

killall -9 rsp.wifiman.bin;

$HERE/rsp.wifiman.bin "$@";