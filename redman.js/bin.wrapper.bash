#!/bin/bash

HERE=$(dirname $(readlink -f $0))

killall -9 rsp.redman.bin;

$HERE/rsp.redman.bin "$@";