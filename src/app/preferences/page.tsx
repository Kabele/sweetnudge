"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useAppContext } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { type Tone, type LoveLanguage, type Preferences as PrefType } from "@/lib/types";

export default function PreferencesPage() {
  const { preferences, setPreferences } = useAppContext();
  const [currentPrefs, setCurrentPrefs] = useState<PrefType>(preferences);
  const { toast } = useToast();

  useEffect(() => {
    setCurrentPrefs(preferences);
  }, [preferences]);

  const handleSave = () => {
    setPreferences(currentPrefs);
    toast({
      title: "Preferences Saved!",
      description: "Your settings have been updated for new message generations.",
    });
  };

  const handleToneChange = (tone: string) => {
    setCurrentPrefs({ ...currentPrefs, tone: tone as Tone });
  };
  
  const handleLoveLanguageChange = (loveLanguage: string) => {
    setCurrentPrefs({ ...currentPrefs, loveLanguage: loveLanguage as LoveLanguage });
  }

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCurrentPrefs({ ...currentPrefs, content: e.target.value });
  };
  
  const isChanged = JSON.stringify(preferences) !== JSON.stringify(currentPrefs);

  const loveLanguageMap: Record<LoveLanguage, string> = {
    wordsOfAffirmation: "Words of Affirmation",
    actsOfService: "Acts of Service",
    receivingGifts: "Receiving Gifts",
    qualityTime: "Quality Time",
    physicalTouch: "Physical Touch",
  };

  return (
    <div className="container mx-auto max-w-2xl space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline tracking-tight lg:text-4xl">
          Your Preferences
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Tailor the AI to your unique style and relationship.
        </p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Message Settings</CardTitle>
          <CardDescription>
            These settings will guide the AI when generating new messages for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label className="text-base">Message Tone</Label>
            <RadioGroup
              value={currentPrefs.tone}
              onValueChange={handleToneChange}
              className="flex space-x-4 pt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="romantic" id="r1" />
                <Label htmlFor="r1">Romantic</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="funny" id="r2" />
                <Label htmlFor="r2">Funny</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="supportive" id="r3" />
                <Label htmlFor="r3">Supportive</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label className="text-base">Spouse's Love Language</Label>
             <RadioGroup
              value={currentPrefs.loveLanguage}
              onValueChange={handleLoveLanguageChange}
              className="grid grid-cols-2 gap-4 pt-2 md:grid-cols-3"
            >
              {Object.entries(loveLanguageMap).map(([key, value]) => (
                <div className="flex items-center space-x-2" key={key}>
                  <RadioGroupItem value={key} id={key} />
                  <Label htmlFor={key}>{value}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="content-prefs" className="text-base">
              Content Ideas (Optional)
            </Label>
            <Textarea
              id="content-prefs"
              placeholder="e.g., mention our upcoming trip, an inside joke, something about their work day..."
              value={currentPrefs.content}
              onChange={handleContentChange}
              rows={4}
            />
            <p className="text-sm text-muted-foreground">
              Add any topics or ideas you'd like the AI to consider.
            </p>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
            <Button onClick={handleSave} disabled={!isChanged}>
                Save Changes
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
