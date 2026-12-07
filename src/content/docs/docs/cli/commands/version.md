---
title: "version"
description: "Print the version of odoopack and how it was built."
sidebar:
  order: 14
---

Print the version of odoopack and how it was built.

```console
$ odoopack version
odoopack 0.0.13
  commit: <git sha>
  built:  <build date>
  go:     go1.27.4 linux/amd64
```

## Usage

```
odoopack version
```

`odoopack --version` prints only the first line. Every request to a registry carries the same version in its `User-Agent` header, `odoopack/<version>`.
