import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/design-system/agent-transaction-99232c/lib/utils";
import { Button } from "@/design-system/agent-transaction-99232c/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/design-system/agent-transaction-99232c/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/design-system/agent-transaction-99232c/components/ui/command";

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ComboboxProps extends Omit<React.ComponentPropsWithoutRef<"button">, "value" | "defaultValue" | "onChange"> {
  options: ComboboxOption[];
  /** Controlled selected value ("" for none). */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  /** Accessible name of the search field inside the popover. */
  searchLabel?: string;
}

/** Searchable single-select built from Popover + Command. */
const Combobox = React.forwardRef<HTMLButtonElement, ComboboxProps>(
  (
    {
      options,
      value: valueProp,
      defaultValue = "",
      onValueChange,
      placeholder = "Select an option",
      searchPlaceholder = "Search…",
      emptyText = "No matches.",
      searchLabel = "Search options",
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false);
    const [inner, setInner] = React.useState(defaultValue);
    const value = valueProp ?? inner;
    const selected = options.find((o) => o.value === value);
    const listId = React.useId();

    const choose = (next: string) => {
      const v = next === value ? "" : next;
      if (valueProp === undefined) setInner(v);
      onValueChange?.(v);
      setOpen(false);
    };

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            aria-controls={listId}
            disabled={disabled}
            className={cn("w-full justify-between font-normal", !selected && "text-muted-foreground", className)}
            {...props}
          >
            <span className="truncate">{selected ? selected.label : placeholder}</span>
            <ChevronsUpDown className="opacity-60" aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[--radix-popover-trigger-width] min-w-56 p-0" align="start">
          <Command>
            <CommandInput placeholder={searchPlaceholder} aria-label={searchLabel} />
            <CommandList id={listId}>
              <CommandEmpty>{emptyText}</CommandEmpty>
              <CommandGroup>
                {options.map((o) => (
                  <CommandItem key={o.value} value={o.label} disabled={o.disabled} onSelect={() => choose(o.value)}>
                    <Check className={cn(o.value === value ? "opacity-100" : "opacity-0")} aria-hidden="true" />
                    {o.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    );
  },
);
Combobox.displayName = "Combobox";

export { Combobox };
