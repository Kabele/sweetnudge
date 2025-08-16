"use client";

import React, { useState, useTransition } from "react";
import { Wand2, Heart, CalendarClock, Copy, Loader2, Send, Sun, Moon, Sunset } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useAppContext } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { generateMessageAction } from "@/app/actions";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { LoveLanguage } from "@/lib/types";

type TimeOfDay = "morning" | "noon" | "night";

const loveLanguageMap: Record<LoveLanguage, string> = {
  wordsOfAffirmation: "Words of Affirmation",
  actsOfService: "Acts of Service",
  receivingGifts: "Receiving Gifts",
  qualityTime: "Quality Time",
  physicalTouch: "Physical Touch",
};

export default function GeneratePage() {
  const { preferences, addFavorite, addScheduled, isFavorite, favorites } = useAppContext();
  const [generatedMessage, setGeneratedMessage] = useState("");
  const [customizedMessage, setCustomizedMessage] = useState("");
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  
  const handleGenerate = () => {
    startTransition(async () => {
      setGeneratedMessage("");
      setCustomizedMessage("");
      const history = favorites.slice(-5).map(f => f.text);
      const result = await generateMessageAction({ ...preferences, contentPreferences: preferences.content, history });
      if (result.error) {
        toast({
          variant: "destructive",
          title: "Generation Failed",
          description: result.error,
        });
      } else if (result.message) {
        setGeneratedMessage(result.message);
        setCustomizedMessage(result.message);
      }
    });
  };
  
  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(customizedMessage);
    toast({ title: "Copied to clipboard!" });
  };
  
  const handleFavorite = () => {
    if (!customizedMessage) return;
    const messageId = generatedMessage; // Simple ID for now
    addFavorite({ id: messageId, text: customizedMessage, createdAt: new Date().toISOString() });
    toast({ title: "Added to favorites!", description: "You can view it in the Favorites section." });
  };

  const handleSchedule = (timeOfDay: TimeOfDay) => {
    if (!customizedMessage) return;

    const now = new Date();
    const sendDate = new Date();
    if (timeOfDay === "morning") {
      sendDate.setHours(9, 0, 0, 0);
    } else if (timeOfDay === "noon") {
        sendDate.setHours(12, 0, 0, 0);
    } else if (timeOfDay === "night") {
        sendDate.setHours(18, 0, 0, 0);
    }

    if (sendDate.getTime() < now.getTime()) {
      sendDate.setDate(sendDate.getDate() + 1);
    }

    const messageId = generatedMessage;
    addScheduled({ id: messageId, text: customizedMessage, createdAt: new Date().toISOString(), sendAt: sendDate.toISOString() });
    toast({ title: "Message Scheduled!", description: `For ${format(sendDate, "PPP 'at' h:mm a")}` });
  }

  const messageId = generatedMessage;
  const alreadyFavorited = isFavorite(messageId);

  return (
    <div className="container mx-auto max-w-2xl space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline tracking-tight lg:text-4xl">
          Craft the Perfect Message
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Let our AI help you find the right words.
        </p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Generator</CardTitle>
          <CardDescription>
            Your current preferences are a '{preferences.tone}' tone and '{loveLanguageMap[preferences.loveLanguage]}' love language. You can change this in Preferences.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGenerate} disabled={isPending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            {isPending ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Wand2 />
            )}
            <span>{isPending ? "Generating..." : "Generate a new message"}</span>
          </Button>
        </CardContent>
      </Card>

      {(isPending || generatedMessage) && (
        <Card className="shadow-lg animate-in fade-in-50">
          <CardHeader>
            <CardTitle>Your Message</CardTitle>
            <CardDescription>
              Here's a message crafted for you. Feel free to customize it!
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isPending ? (
                <div className="space-y-2">
                    <div className="w-full h-4 rounded-full bg-muted animate-pulse" />
                    <div className="w-5/6 h-4 rounded-full bg-muted animate-pulse" />
                    <div className="w-full h-4 rounded-full bg-muted animate-pulse" />
                </div>
            ) : (
                <Textarea
                    value={customizedMessage}
                    onChange={(e) => setCustomizedMessage(e.target.value)}
                    rows={5}
                    className="text-base"
                />
            )}
          </CardContent>
          <CardFooter className="flex flex-wrap justify-end gap-2">
            <Button variant="outline" onClick={handleCopyToClipboard} disabled={!customizedMessage}>
              <Copy />
              <span>Copy</span>
            </Button>
            <Button variant={alreadyFavorited ? "secondary" : "outline"} onClick={handleFavorite} disabled={!customizedMessage || alreadyFavorited}>
              <Heart className={cn(alreadyFavorited && "fill-current text-red-500")} />
              <span>{alreadyFavorited ? "Favorited" : "Favorite"}</span>
            </Button>
            
            <Popover>
              <PopoverTrigger asChild>
                <Button disabled={!customizedMessage}>
                  <CalendarClock />
                  <span>Schedule</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-4 flex flex-col gap-2">
                <Button onClick={() => handleSchedule("morning")}><Sun className="mr-2" /> Schedule for Morning</Button>
                <Button onClick={() => handleSchedule("noon")}><Sunset className="mr-2" /> Schedule for Noon</Button>
                <Button onClick={() => handleSchedule("night")}><Moon className="mr-2" /> Schedule for Night</Button>
              </PopoverContent>
            </Popover>

          </CardFooter>
        </Card>
      )}
    </div>
  );
}
