"use client";

import React, { useState, useTransition } from "react";
import { Heart, Copy, Trash2, Wand2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAppContext } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { improveMessageAction } from "@/app/actions";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { LoveLanguage } from "@/lib/types";

const loveLanguageMap: Record<LoveLanguage, string> = {
  wordsOfAffirmation: "Words of Affirmation",
  actsOfService: "Acts of Service",
  receivingGifts: "Receiving Gifts",
  qualityTime: "Quality Time",
  physicalTouch: "Physical Touch",
};

export default function FavoritesPage() {
  const { favorites, removeFavorite, preferences } = useAppContext();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [improvedMessage, setImprovedMessage] = useState("");

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied to clipboard!" });
  };
  
  const handleImprove = () => {
    startTransition(async () => {
        setImprovedMessage("");
        const result = await improveMessageAction({
            savedMessages: favorites.map(f => f.text),
            feedback: "User wants more messages like these.",
            preferences: `Tone: ${preferences.tone}, Love Language: ${loveLanguageMap[preferences.loveLanguage]}, Content: ${preferences.content}`
        });
        if (result.error) {
            toast({
              variant: "destructive",
              title: "Improvement Failed",
              description: result.error,
            });
        } else if (result.message) {
            setImprovedMessage(result.message);
        }
    });
  }

  return (
    <div className="container mx-auto max-w-4xl space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline tracking-tight lg:text-4xl">
          Your Favorite Messages
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          The words that mean the most.
        </p>
      </div>

      {favorites.length > 1 && (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>AI Suggestion</CardTitle>
                <CardDescription>Based on your favorites, let AI create an even better message.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button onClick={handleImprove} disabled={isPending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    {isPending ? <Loader2 className="animate-spin" /> : <Wand2 />}
                    <span>{isPending ? "Thinking..." : "Generate an improved message"}</span>
                </Button>
                {improvedMessage && (
                    <div className="mt-4 p-4 border rounded-lg bg-secondary">
                        <p className="text-secondary-foreground">{improvedMessage}</p>
                        <div className="flex justify-end mt-2">
                             <Button variant="ghost" size="sm" onClick={() => handleCopy(improvedMessage)}>
                                <Copy className="w-4 h-4 mr-2" />
                                Copy
                            </Button>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
      )}

      {favorites.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-20 text-center shadow-lg">
          <CardHeader>
            <Heart className="w-16 h-16 mx-auto text-muted-foreground/50" />
            <CardTitle className="mt-4">No Favorites Yet</CardTitle>
            <CardDescription>
              Go to the 'Generate' page to create and save messages you love.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {favorites.map((msg) => (
            <Card key={msg.id} className="flex flex-col shadow-md">
              <CardContent className="flex-1 p-6">
                <p className="text-card-foreground">{msg.text}</p>
              </CardContent>
              <CardFooter className="flex justify-end gap-2 p-4 pt-0">
                <Button variant="ghost" size="icon" onClick={() => handleCopy(msg.text)}>
                  <Copy className="w-4 h-4" />
                </Button>
                
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will permanently delete this favorite message. This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => removeFavorite(msg.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
