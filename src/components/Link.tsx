import NextLink from "next/link";
import type { ComponentProps } from "react";

/** Next prefetches linked pages, hero photos included. Off by default to save visitors' mobile data. */
export const Link = (props: ComponentProps<typeof NextLink>) => <NextLink prefetch={false} {...props} />;
