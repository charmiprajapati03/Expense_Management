"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { companies, currencies } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CompanySchema = z.object({
  name: z.string().min(2, "Company name must be at least 2 characters."),
  baseCurrency: z.string().length(3, "Currency must be a 3-letter code."),
});

export function CompanyForm() {
  const { user, hasRole } = useAuth();
  const { toast } = useToast();
  const company = companies.find(c => c.id === user?.companyId);
  const isReadOnly = !hasRole("Admin");

  const form = useForm({
    resolver: zodResolver(CompanySchema),
    defaultValues: {
      name: company?.name || "",
      baseCurrency: company?.baseCurrency || "USD",
    },
  });

  const onSubmit = (data: z.infer<typeof CompanySchema>) => {
    toast({
      title: "Company Settings Updated",
      description: "Your company information has been saved.",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Company Settings</CardTitle>
        <CardDescription>Manage your company's information and defaults.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Name</FormLabel>
                  <FormControl>
                    <Input {...field} readOnly={isReadOnly} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="baseCurrency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Base Currency</FormLabel>
                  <Select 
                    onValueChange={field.onChange} 
                    value={field.value || undefined}  // <-- use value instead of defaultValue
                    disabled={isReadOnly}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      {currencies
                        .filter(c => c && c.trim() !== "") // remove empty strings
                        .map(c => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>

                  <FormDescription>This is the default currency for your reports.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          {!isReadOnly && (
            <CardFooter className="border-t px-6 py-4">
              <Button type="submit">Save Changes</Button>
            </CardFooter>
          )}
        </form>
      </Form>
    </Card>
  );
}
