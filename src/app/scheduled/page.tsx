"use client";

import React from "react";
import { CalendarClock, Trash2 } from "lucide-react";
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
import { format } from "date-fns";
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

export default function ScheduledPage() {
  const { scheduled, removeScheduled } = useAppContext();

  return (
    <div className="container mx-auto max-w-4xl space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline tracking-tight lg:text-4xl">
          Scheduled Messages
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Your sweet nudges, ready to be sent.
        </p>
      </div>

      {scheduled.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-20 text-center shadow-lg">
          <CardHeader>
            <CalendarClock className="w-16 h-16 mx-auto text-muted-foreground/50" />
            <CardTitle className="mt-4">No Messages Scheduled</CardTitle>
            <CardDescription>
              Go to the 'Generate' page to create and schedule messages.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="space-y-4">
          {scheduled.map((msg) => (
            <Card key={msg.id} className="shadow-md">
              <CardHeader className="flex flex-row items-start justify-between">
                <div>
                  <CardTitle>To be sent on</CardTitle>
                  <CardDescription className="font-semibold text-primary-foreground">
                    {format(new Date(msg.sendAt), "EEEE, MMMM d, yyyy 'at' h:mm a")}
                  </CardDescription>
                </div>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10 -mt-2 -mr-2">
                        <Trash2 className="w-5 h-5" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Cancel this message?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will cancel the scheduled message. This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Keep it</AlertDialogCancel>
                      <AlertDialogAction onClick={() => removeScheduled(msg.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        Cancel Message
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

              </CardHeader>
              <CardContent>
                <p className="p-4 rounded-lg bg-secondary text-secondary-foreground">
                  {msg.text}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
