'use client';

import { useForm, type ControllerRenderProps } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { insertInquirySchema, insertSubscriberSchema, type InsertInquiry, type InsertSubscriber } from "@platform/db";
import { useContact } from "@/hooks/use-contact";
import { useNewsletter } from "@/hooks/use-newsletter";
import { Button } from "@platform/ui/components/button";
import { Input } from "@platform/ui/components/input";
import { Textarea } from "@platform/ui/components/textarea";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@platform/ui/components/form";

export function ContactSection() {
  const contactForm = useForm<InsertInquiry>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: { name: "", email: "", message: "", phone: "" },
  });

  const newsletterForm = useForm<InsertSubscriber>({
    resolver: zodResolver(insertSubscriberSchema),
    defaultValues: { email: "" },
  });

  const contactMutation = useContact();
  const newsletterMutation = useNewsletter();

  const onContactSubmit = (data: InsertInquiry) => {
    contactMutation.mutate(data, { onSuccess: () => contactForm.reset() });
  };

  const onNewsletterSubmit = (data: InsertSubscriber) => {
    newsletterMutation.mutate(data, { onSuccess: () => newsletterForm.reset() });
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="py-32 bg-white relative z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: heading + newsletter */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-display font-bold mb-6">
              Let's Grow <br />
              <span className="text-[hsl(var(--orange-action))]">Together</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-10">
              Ready to transform your business? Send us a message and our team will analyze your
              current ecosystem.
            </p>

            <div className="bg-[hsl(var(--green-growth))/10] p-8 rounded-3xl border border-[hsl(var(--green-growth))/20] shadow-inner">
              <h3 className="text-2xl font-bold mb-4 font-display text-[hsl(var(--green-growth))]">
                Join our Newsletter
              </h3>
              <p className="mb-6 text-sm text-foreground/70">
                Get weekly insights on bio-mimetic growth strategies.
              </p>

              <Form {...newsletterForm}>
                <form
                  onSubmit={newsletterForm.handleSubmit(onNewsletterSubmit)}
                  className="flex gap-2"
                >
                  <FormField
                    control={newsletterForm.control}
                    name="email"
                    render={({ field }: { field: ControllerRenderProps<InsertSubscriber, "email"> }) => (
                      <FormItem className="flex-1">
                        <FormControl>
                          <Input
                            placeholder="Enter your email"
                            className="bg-white border-transparent h-12 shadow-sm focus:ring-2 ring-[hsl(var(--green-growth))/20]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    disabled={newsletterMutation.isPending}
                    className="bg-[hsl(var(--green-growth))] hover:bg-[hsl(var(--green-growth))/90] h-12 px-6 shadow-md hover:shadow-lg transition-all"
                  >
                    {newsletterMutation.isPending ? "Joining..." : "Join"}
                  </Button>
                </form>
              </Form>
            </div>
          </motion.div>

          {/* Right: contact form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-50 p-8 md:p-10 rounded-3xl shadow-2xl border border-border"
          >
            <Form {...contactForm}>
              <form onSubmit={contactForm.handleSubmit(onContactSubmit)} className="space-y-6">
                <FormField
                  control={contactForm.control}
                  name="name"
                  render={({ field }: { field: ControllerRenderProps<InsertInquiry, "name"> }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          placeholder="Your Name"
                          className="h-14 bg-white rounded-xl text-lg px-6 shadow-sm border-transparent focus:border-primary transition-all"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={contactForm.control}
                    name="email"
                    render={({ field }: { field: ControllerRenderProps<InsertInquiry, "email"> }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            placeholder="Email Address"
                            className="h-14 bg-white rounded-xl text-lg px-6 shadow-sm border-transparent focus:border-primary transition-all"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={contactForm.control}
                    name="phone"
                    render={({ field }: { field: ControllerRenderProps<InsertInquiry, "phone"> }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            placeholder="Phone (Optional)"
                            className="h-14 bg-white rounded-xl text-lg px-6 shadow-sm border-transparent focus:border-primary transition-all"
                            {...field}
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={contactForm.control}
                  name="message"
                  render={({ field }: { field: ControllerRenderProps<InsertInquiry, "message"> }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about your goals..."
                          className="min-h-[150px] bg-white rounded-xl text-lg p-6 resize-none shadow-sm border-transparent focus:border-primary transition-all"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full h-14 text-lg rounded-xl bg-[hsl(var(--blue-tech))] hover:bg-[hsl(var(--blue-tech))/90] shadow-lg shadow-blue-500/20 hover:shadow-xl transition-all"
                >
                  {contactMutation.isPending ? (
                    "Sending..."
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Message <ArrowRight size={20} />
                    </span>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
