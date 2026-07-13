"use client";

import { useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MenuItem, Stack, TextField } from "@mui/material";

const sortOptions = [
  { value: "", label: "Default" },
  { value: "name", label: "Name (A-Z)" },
  { value: "name_desc", label: "Name (Z-A)" },
];

export default function UsersToolbar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updateParam = (key: "search" | "sort", value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  const handleSearchChange = (value: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    // avoid a router navigation on every keystroke
    debounceRef.current = setTimeout(() => {
      updateParam("search", value.trim());
    }, 300);
  };

  return (
    <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
      <TextField
        label="Search by name or email"
        defaultValue={searchParams.get("search") ?? ""}
        onChange={(event) => handleSearchChange(event.target.value)}
        size="small"
        fullWidth
      />
      <TextField
        select
        label="Sort"
        value={searchParams.get("sort") ?? ""}
        onChange={(event) => updateParam("sort", event.target.value)}
        size="small"
        sx={{ minWidth: 180 }}
      >
        {sortOptions.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    </Stack>
  );
}
