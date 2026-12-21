# kanggesu-data

A JSON mirror of the National Taiwan Craft Research and Development Institute's [Taiwanese craft word bank (台語工藝詞庫)](https://kanggesu.ntcri.gov.tw/NTCRI_TaigiWebSite) (CC BY-NC), with each entry's recording.

## Usage

```bash
make scrape   # data/scrape-<date>.json
make audio    # data/audio/<entriesBaseId>.mp3
```

`make audio` downloads every entry's `audioPath` from the newest scrape, byte for byte, into `data/audio/<entriesBaseId>.mp3`. A rerun fetches only files not there yet; links the site does not serve (404) are listed.

## Acknowledgements

Inspired by [kemdict/kemdict-data-pts-taigitv](https://github.com/kemdict/kemdict-data-pts-taigitv)

## License

- Code License: Apache License 2.0 — free to use, modify, and distribute.
- Data License: CC BY-NC — non-commercial use only, with attribution. The recordings in `data/audio/` are the institute's, unchanged, under the same terms.
