import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle2, Shield, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const australianStates = [
  { value: "NSW", label: "New South Wales" },
  { value: "VIC", label: "Victoria" },
  { value: "QLD", label: "Queensland" },
  { value: "WA", label: "Western Australia" },
  { value: "SA", label: "South Australia" },
  { value: "TAS", label: "Tasmania" },
  { value: "ACT", label: "Australian Capital Territory" },
  { value: "NT", label: "Northern Territory" },
];

const councilsByState: Record<string, string[]> = {
  NSW: ["Sydney City", "Parramatta", "Blacktown", "Penrith", "Liverpool", "Canterbury-Bankstown", "Northern Beaches", "Central Coast", "Wollongong", "Newcastle"],
  VIC: ["Melbourne City", "Greater Geelong", "Casey", "Wyndham", "Monash", "Boroondara", "Brimbank", "Moreland", "Darebin", "Knox"],
  QLD: ["Brisbane City", "Gold Coast", "Sunshine Coast", "Moreton Bay", "Logan", "Ipswich", "Cairns", "Townsville", "Redland", "Toowoomba"],
  WA: ["Perth City", "Stirling", "Joondalup", "Wanneroo", "Gosnells", "Rockingham", "Canning", "Cockburn", "Mandurah", "Fremantle"],
  SA: ["Adelaide City", "Charles Sturt", "Onkaparinga", "Salisbury", "Tea Tree Gully", "Marion", "Port Adelaide Enfield", "Playford", "Mitcham", "West Torrens"],
  TAS: ["Hobart City", "Launceston", "Glenorchy", "Clarence", "Devonport", "Burnie", "Kingborough", "Central Coast", "Brighton", "Huon Valley"],
  ACT: ["Canberra Central", "Belconnen", "Gungahlin", "Tuggeranong", "Woden Valley", "Weston Creek", "Molonglo Valley"],
  NT: ["Darwin City", "Palmerston", "Alice Springs", "Katherine", "Litchfield", "Tennant Creek"],
};

// Sample Australian addresses for autocomplete
const sampleAddresses = [
  "1 George Street, Sydney NSW 2000",
  "100 Collins Street, Melbourne VIC 3000",
  "1 William Street, Brisbane QLD 4000",
  "1 St Georges Terrace, Perth WA 6000",
  "1 King William Street, Adelaide SA 5000",
  "1 Elizabeth Street, Hobart TAS 7000",
  "1 London Circuit, Canberra ACT 2600",
  "1 Smith Street, Darwin NT 0800",
  "42 Oxford Street, Sydney NSW 2010",
  "200 Queen Street, Melbourne VIC 3000",
  "50 Ann Street, Brisbane QLD 4000",
  "123 Main Road, Blacktown NSW 2148",
  "456 High Street, Kew VIC 3101",
  "789 Pacific Highway, Chatswood NSW 2067",
  "321 Chapel Street, Prahran VIC 3181",
];

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(/^(\+61|0)[2-478](\d{8}|\d{4}\s?\d{4})$|^(\+61|0)4\d{2}\s?\d{3}\s?\d{3}$|^(\+61|0)4\d{8}$/, 
      "Please enter a valid Australian phone number (e.g., 0400 000 000 or 02 1234 5678)"),
  state: z.string().min(1, "Please select your state"),
  council: z.string().min(1, "Please select your council"),
  address: z
    .string()
    .min(10, "Please enter a complete address")
    .max(200, "Address is too long"),
});

type FormValues = z.infer<typeof formSchema>;

const AssessmentForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [addressSuggestions, setAddressSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [availableCouncils, setAvailableCouncils] = useState<string[]>([]);
  const addressInputRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      state: "",
      council: "",
      address: "",
    },
  });

  const selectedState = form.watch("state");

  // Update councils when state changes
  useEffect(() => {
    if (selectedState) {
      setAvailableCouncils(councilsByState[selectedState] || []);
      form.setValue("council", ""); // Reset council when state changes
    }
  }, [selectedState, form]);

  // Handle address input change for autocomplete
  const handleAddressChange = (value: string) => {
    form.setValue("address", value);
    
    if (value.length >= 3) {
      const filtered = sampleAddresses.filter(addr => 
        addr.toLowerCase().includes(value.toLowerCase())
      );
      setAddressSuggestions(filtered.slice(0, 5));
      setShowSuggestions(filtered.length > 0);
    } else {
      setShowSuggestions(false);
    }
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (addressInputRef.current && !addressInputRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke('submit-form', {
        body: {
          ...data,
          state: `${data.state} - ${data.council}`,
        },
      });

      if (error) {
        throw error;
      }

      setIsSubmitted(true);
      toast({
        title: "Request Submitted!",
        description: "We'll review your details and get back to you within a few days.",
      });
    } catch (error) {
      console.error('Form submission error:', error);
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="assessment-form" className="py-24 bg-secondary/50 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Form info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
                Get Started
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                Request Your Free Assessment
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Fill out the form with your details and we'll get back to you 
                within a few days with clear advice on your options.
              </p>

              {/* What happens next */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">What happens next?</h3>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <p className="text-muted-foreground">You receive confirmation of your submission</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <p className="text-muted-foreground">We assess your valuation and market indicators</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <p className="text-muted-foreground">You receive clear advice within a few days</p>
                </div>
              </div>

              {/* Trust badge */}
              <div className="mt-8 p-4 rounded-xl bg-accent/5 border border-accent/20 inline-flex items-center gap-3">
                <Shield className="w-6 h-6 text-accent" />
                <span className="text-foreground font-medium">100% Refund if Unsuccessful</span>
              </div>
            </motion.div>

            {/* Right - Form */}
            <motion.div
              className="bg-card rounded-3xl border border-border shadow-xl p-8 transition-colors duration-300"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
                    <CheckCircle2 className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Thank You!</h3>
                  <p className="text-muted-foreground">
                    Your request has been submitted. We'll be in touch within a few days.
                  </p>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="John Smith" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="john@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone *</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="0400 000 000" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>State *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select state" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {australianStates.map((state) => (
                                  <SelectItem key={state.value} value={state.value}>
                                    {state.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="council"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Council *</FormLabel>
                            <Select 
                              onValueChange={field.onChange} 
                              value={field.value}
                              disabled={!selectedState}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder={selectedState ? "Select council" : "Select state first"} />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {availableCouncils.map((council) => (
                                  <SelectItem key={council} value={council}>
                                    {council}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Property Address *</FormLabel>
                          <div ref={addressInputRef} className="relative">
                            <FormControl>
                              <Input 
                                placeholder="Start typing your address..."
                                {...field}
                                onChange={(e) => handleAddressChange(e.target.value)}
                                onFocus={() => {
                                  if (field.value.length >= 3 && addressSuggestions.length > 0) {
                                    setShowSuggestions(true);
                                  }
                                }}
                                autoComplete="off"
                              />
                            </FormControl>
                            {showSuggestions && (
                              <div className="absolute z-50 w-full mt-1 bg-popover border border-border rounded-lg shadow-lg overflow-hidden">
                                {addressSuggestions.map((suggestion, index) => (
                                  <button
                                    key={index}
                                    type="button"
                                    className="w-full px-4 py-3 text-left text-sm hover:bg-accent/10 transition-colors border-b border-border last:border-b-0"
                                    onClick={() => {
                                      form.setValue("address", suggestion);
                                      setShowSuggestions(false);
                                    }}
                                  >
                                    {suggestion}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" variant="accent" size="xl" className="w-full group" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Request
                          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      By submitting, you agree to our terms of service and privacy policy.
                    </p>
                  </form>
                </Form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AssessmentForm;