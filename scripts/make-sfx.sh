#!/bin/sh
# Synthesizes the shared sound effects into shared/sfx (deterministic, no downloads).
# pop.wav, ding.wav, tick.wav, open.wav and close.wav are the original recordings and are left alone.
# usage: sh scripts/make-sfx.sh
set -e
cd "$(dirname "$0")/../shared/sfx"
gen() { ffmpeg -hide_banner -loglevel error -y -f lavfi -i "$2" ${3:+-af "$3"} -ar 44100 -ac 1 "$1.wav"; }
gen whoosh "anoisesrc=d=0.55:c=pink:seed=7" "bandpass=f=900:width_type=o:w=2,afade=t=in:d=0.25,afade=t=out:st=0.3:d=0.25,volume=2.2"
gen bubble "aevalsrc=0.6*sin(2*PI*t*(380+1400*t))*exp(-9*t):d=0.28" "afade=t=out:st=0.2:d=0.08"
gen key "anoisesrc=d=0.035:c=white:seed=3" "highpass=f=2500,afade=t=out:d=0.035,volume=0.7"
gen draw "anoisesrc=d=0.5:c=white:seed=11" "bandpass=f=4200:width_type=o:w=1.5,afade=t=in:d=0.15,afade=t=out:st=0.3:d=0.2,volume=0.9"
gen chime "aevalsrc=0.45*(lt(t\,0.12)*sin(2*PI*1046.5*t)*exp(-10*t)+gte(t\,0.12)*sin(2*PI*1568*(t-0.12))*exp(-5*(t-0.12))):d=0.7"
gen buzz "aevalsrc=0.35*sgn(sin(2*PI*140*t))*exp(-4*t)+0.25*sgn(sin(2*PI*147*t))*exp(-4*t):d=0.4" "lowpass=f=1800"
gen sparkle "aevalsrc=0.3*(sin(2*PI*2093*t)*exp(-9*t)+gte(t\,0.07)*sin(2*PI*2637*(t-0.07))*exp(-9*(t-0.07))+gte(t\,0.14)*sin(2*PI*3136*(t-0.14))*exp(-8*(t-0.14))):d=0.8"
gen thud "aevalsrc=0.9*sin(2*PI*t*(140-160*t))*exp(-12*t):d=0.3"
