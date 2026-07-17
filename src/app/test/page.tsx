"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Search, Info, Terminal, ChevronRight, Check } from "lucide-react";

export default function ShowcasePage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [switchChecked, setSwitchChecked] = useState(false);
  const [checkboxChecked, setCheckboxChecked] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground py-16 px-6 md:px-12">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="border-b pb-6">
          <h1 className="text-4xl font-bold tracking-tight text-gradient">UI Components Showcase</h1>
          <p className="text-muted-foreground mt-2">
            A comprehensive overview and design preview of the flat custom shadcn/neumorphic UI elements embedded within this Next.js project.
          </p>
        </div>

        {/* Buttons Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Buttons</h2>
          <div className="flex flex-wrap gap-4 items-center">
            <Button>Default Button</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link Style</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
          </div>
          <p className="text-xs text-muted-foreground">Variants: default, secondary, outline, ghost, destructive, link</p>
        </section>

        {/* Badges Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Badges</h2>
          <div className="flex flex-wrap gap-3">
            <Badge>Default Badge</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </section>

        {/* Cards Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Cards</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="neu">
              <CardHeader>
                <CardTitle>Standard Card Layout</CardTitle>
                <CardDescription>Visualizing structural containers</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Cards serve as layout blocks to cleanly demarcate portfolios, skills, or experience statements with optional subtle drop-shadow filters.
                </p>
              </CardContent>
              <CardFooter className="flex justify-between items-center">
                <span className="text-xs text-primary font-medium">Category Badge</span>
                <Button variant="outline" size="sm">Action</Button>
              </CardFooter>
            </Card>

            <Card className="neu-inset">
              <CardHeader>
                <CardTitle>Inset Neumorphic Card</CardTitle>
                <CardDescription>Sunk shadow depth container style</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Utilizes custom tailwind utility classes (`.neu-inset` or `.neu-pressed`) mapping oklch values to represent realistic soft physical indentations.
                </p>
              </CardContent>
              <CardFooter>
                <span className="text-xs text-muted-foreground">Active State Indicator</span>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Alerts Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Alert Messages</h2>
          <div className="space-y-3">
            <Alert>
              <Terminal className="h-4 w-4" />
              <AlertTitle>Heads up!</AlertTitle>
              <AlertDescription>
                You can add components dynamically. This alert serves as a primary notifications container.
              </AlertDescription>
            </Alert>

            <Alert variant="destructive">
              <Info className="h-4 w-4" />
              <AlertTitle>Attention Needed</AlertTitle>
              <AlertDescription>
                A severe transaction threat or API degradation has been logged in the system.
              </AlertDescription>
            </Alert>
          </div>
        </section>

        {/* Controls (Checkbox & Switch) */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Selection Controls</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="neu p-6 flex flex-col justify-between space-y-4">
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="showcase-checkbox"
                  checked={checkboxChecked}
                  onCheckedChange={(checked: boolean) => setCheckboxChecked(!!checked)}
                />
                <label
                  htmlFor="showcase-checkbox"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  Accept Terms and Conditions
                </label>
              </div>
              <p className="text-xs text-muted-foreground">
                Checkbox State: <strong className="text-primary">{checkboxChecked ? "Checked" : "Unchecked"}</strong>
              </p>
            </Card>

            <Card className="neu p-6 flex flex-col justify-between space-y-4">
              <div className="flex items-center space-x-3 justify-between">
                <span className="text-sm font-medium">Toggle Dark Theme Preset</span>
                <Switch
                  id="showcase-switch"
                  checked={switchChecked}
                  onCheckedChange={setSwitchChecked}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Switch State: <strong className="text-primary">{switchChecked ? "On" : "Off"}</strong>
              </p>
            </Card>
          </div>
        </section>

        {/* Tabs & Accordion Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Tabs & Accordions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="details">Details</TabsTrigger>
                </TabsList>
                <TabsContent value="overview">
                  <Card className="p-4 border-t-0 rounded-t-none">
                    <p className="text-sm text-muted-foreground">
                      Overview tab content. Pre-rendered server metadata structures align dynamically inside tabs panels.
                    </p>
                  </Card>
                </TabsContent>
                <TabsContent value="details">
                  <Card className="p-4 border-t-0 rounded-t-none">
                    <p className="text-sm text-muted-foreground">
                      Details tab content. Complete package metadata outlines are cached for immediate interactive swaps.
                    </p>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            <div>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Is it accessible?</AccordionTrigger>
                  <AccordionContent>
                    Yes. It adheres to the WAI-ARIA design pattern using custom Radix primitive roots under the hood.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Is styling customizable?</AccordionTrigger>
                  <AccordionContent>
                    Yes. Every radius, color, and drop-shadow parameter utilizes CSS custom properties parsed by PostCSS.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        {/* Dialog Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Modals & Dialogs</h2>
          <div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">Launch Overlay Dialog</Button>
              </DialogTrigger>
              <DialogContent className="neu-lg">
                <DialogTitle>Interactive Modal Demo</DialogTitle>
                <DialogDescription>
                  This overlay modal prevents document scrolling, locks focus keyboard interaction patterns, and handles closing actions cleanly.
                </DialogDescription>
                <div className="flex justify-end gap-2 mt-4">
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>Close</Button>
                  <Button onClick={() => setDialogOpen(false)}>Confirm Action</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </section>

      </div>
    </div>
  );
}
