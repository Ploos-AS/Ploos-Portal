# M8.5 Portfolio navigation foundation

Separate /internal/portfolio namespace, bilingual server-side link definitions, permission-aware navigation helper and deny-by-default layout. Current layout deliberately denies all access: no live session store or Core authorization client. Customer preview navigation unchanged. Subroutes are reserved names, not implemented pages. Layout is not sufficient authorization for future endpoints: each server load/API must independently enforce access. No private data or credentials exposed. CI and browser tests pending.
