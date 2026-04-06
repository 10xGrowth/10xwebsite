'use client';

import React, { useState, useEffect } from 'react';
import { formatDistanceToNow, parseISO, isValid } from 'date-fns';

interface TimeAgoProps {
  date: string | Date | null | undefined;
  className?: string;
}

/**
 * A real-time "Time Ago" component that updates every minute.
 * It also handles potential timezone offsets by ensuring UTC parsing
 * for timestamps from the database that might lack a 'Z' suffix.
 */
export function TimeAgo({ date, className }: TimeAgoProps) {
  const [timeAgo, setTimeAgo] = useState<string>(() => {
    if (!date) return 'Just now';
    return 'Calculating...';
  });

  useEffect(() => {
    if (!date) {
      setTimeAgo('Just now');
      return;
    }

    const updateTime = () => {
      try {
        let parsedDate: Date;

        if (typeof date === 'string') {
          // Normalize the date string to be an ISO-8601 string
          let normalized = date.trim();
          
          // If it's a simple "YYYY-MM-DD HH:MM:SS" format, convert to "YYYY-MM-DDTHH:MM:SS"
          if (!normalized.includes('T') && normalized.includes(' ')) {
            normalized = normalized.replace(' ', 'T');
          }
          
          // Ensure it's treated as UTC if no timezone is specified
          if (!normalized.includes('Z') && !normalized.includes('+')) {
            normalized += 'Z';
          }
          
          parsedDate = parseISO(normalized);
        } else {
          parsedDate = date;
        }

        if (!isValid(parsedDate)) {
          setTimeAgo('Invalid date');
          return;
        }

        // Sometimes the database is slightly ahead of the client clock
        const now = new Date();
        if (parsedDate > now) {
          setTimeAgo('Just now');
        } else {
          setTimeAgo(formatDistanceToNow(parsedDate, { addSuffix: true }));
        }
      } catch (err) {
        console.error('Error parsing date in TimeAgo:', err);
        setTimeAgo('Just now');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [date]);

  return <span className={className}>{timeAgo}</span>;
}
