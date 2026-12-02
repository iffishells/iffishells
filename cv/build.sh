#!/bin/sh
# Build both versions of the CV:
#   main.pdf                          for applications (includes personal.tex)
#   ../docs/Muhammad_Iftikhar_CV.pdf  for the website (no phone number)
set -e
cd "$(dirname "$0")"
latexmk -lualatex -interaction=nonstopmode -halt-on-error main.tex
latexmk -lualatex -interaction=nonstopmode -halt-on-error \
  -jobname=Muhammad_Iftikhar_CV -usepretex='\def\publicversion{}' main.tex
cp Muhammad_Iftikhar_CV.pdf ../docs/Muhammad_Iftikhar_CV.pdf
echo "Built main.pdf and docs/Muhammad_Iftikhar_CV.pdf"
