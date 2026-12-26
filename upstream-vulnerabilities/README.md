# Upstream Directus advisory review

The `directus` workspace directory contains Outroll's `@outroll/directus-lts` package (version `1.1.3`). npm audit therefore evaluates upstream `directus` advisory version ranges against that synthetic package version. The corresponding `pnpm.auditConfig.ignoreGhsas` entries are reviewed exceptions, not blanket suppressions for transitive dependencies.

## Fixed in the Directus 9.26 baseline

- `GHSA-xmjj-3c76-5w84`
- `GHSA-77qm-wvqq-fg79`
- `GHSA-j3rg-3rgm-537h`
- `GHSA-4hmq-ggrm-qfc6`
- `GHSA-8vg2-wf3q-mwv7`
- `GHSA-m5q3-8wgf-x8xf`
- `GHSA-g27j-74fp-xfpr`

## Fixed or backported in this branch

- `GHSA-pmf4-v838-29hg`
- `GHSA-7cvf-pxgp-42fc`
- `GHSA-rmjh-cf9q-pv7q`
- `GHSA-f24x-rm6g-3w5v`
- `GHSA-9x5g-62gj-wqf2`
- `GHSA-8jpw-gpr4-8cmh`
- `GHSA-3573-4c68-g8cc`
- `GHSA-jr94-gj3h-c8rf`
- `GHSA-6q22-g298-grjh`
- `GHSA-ph52-67fq-75wj`
- `GHSA-wv3h-5fx7-966h`
- `GHSA-wxwm-3fxv-mrvx`
- `GHSA-8m32-p958-jg99`
- `GHSA-mvv8-v4jj-g47j`
- `GHSA-393c-p46r-7c95`
- `GHSA-cf45-hxwj-4cfj`
- `GHSA-22rr-f3p8-5gf8`
- `GHSA-c6w9-5g5j-jh2p`
- `GHSA-j5h6-vqc3-phqh`
- `GHSA-38hg-ww64-rrwc`
- `GHSA-7h45-q5jx-7r87`
- `GHSA-56p6-qw3c-fq2g`
- `GHSA-mx4v-3x73-73jq`
- `GHSA-xw72-c69j-h2rj`
- `GHSA-g293-vf99-xv36`
- `GHSA-vxm6-54v8-hq4c`
- `GHSA-mcgv-x48q-r8xf`
- `GHSA-9329-5m46-qcvf`
- `GHSA-q75c-4gmv-mg9x`
- `GHSA-gwvv-rr68-cmv6`
- `GHSA-32cw-mf7w-gpqr`
- `GHSA-x3q5-23vv-x5w8`
- `GHSA-fq27-7m2r-q6vm`
- `GHSA-p623-wgx3-wxp8`
- `GHSA-2xcm-7h22-3m66`
- `GHSA-chfm-g7r3-vv42`
- `GHSA-7vcx-mhxq-9j96`
- `GHSA-788p-cvgf-q973`
- `GHSA-5h38-6755-g83w`
- `GHSA-vw58-ph65-6rxp`
- `GHSA-r6wx-627v-gh2f`
- `GHSA-9qrm-48qf-r2rw`
- `GHSA-hxgm-ghmv-xjjm`

## Not applicable to this fork

- `GHSA-vv2v-pw69-8crf`: the Block Editor is not present.
- `GHSA-cph6-524f-3hgr`: the affected collection code was introduced after this fork.
- `GHSA-qqmv-5p3g-px89`: TUS uploads are not implemented.
- `GHSA-8xp8-xrh2-88vr`: public registration is not present in this Directus 9 baseline.
- `GHSA-rg58-6fqv-qrqw`, `GHSA-mww8-4gwh-rjfw`, `GHSA-97xr-jchp-xm3c`, `GHSA-f3mg-j7hc-hh45`, `GHSA-jvxj-w2qp-5vmx`, `GHSA-ff8w-8crv-9rcf`: this fork does not expose the WebSocket API.
- `GHSA-4jw7-6mqj-vrhq`, `GHSA-xf86-hfpm-92xr`, `GHSA-r9xq-xp38-j4j3`: AI features are not present.
- `GHSA-3742-46gx-c8cc`, `GHSA-xjxq-pj7h-g676`: TUS uploads are not implemented.
- `GHSA-mwp7-5r98-862p`: sandboxed extension `request.urls` scopes are not implemented.
