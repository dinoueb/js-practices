#!/usr/bin/env node

import { parseArgs } from "node:util";

const MAX_WEEK_COUNT = 6;
const DAYS_OF_WEEK = ["日", "月", "火", "水", "木", "金", "土"];
const SATURDAY = 6;
const BLANK_SPACE = 0;
const CALENDAR_FORMAT_WIDTHS = {
  year: 12,
  month: 9,
  week: 22,
  day: 2,
  wday: 15,
};

const main = () => {
  const options = parseOptions(process.argv.slice(2));
  const targetDate = buildTargetDate(options);
  const calendar = buildCalendar(targetDate);
  printCalendar(calendar, targetDate);
};

const parseOptions = (args) => {
  const options = {
    month: {
      type: "string",
      short: "m",
    },
    year: {
      type: "string",
      short: "y",
    },
  };

  return parseArgs({ args, options })["values"];
};

const buildTargetDate = (options) => {
  const today = new Date();
  const year = Object.hasOwn(options, "year")
    ? parseInt(options.year)
    : today.getFullYear();
  const month = Object.hasOwn(options, "month")
    ? parseInt(options.month) - 1
    : today.getMonth();

  return new Date(year, month);
};

const buildCalendar = (date) => {
  let calendar = new Array(MAX_WEEK_COUNT);
  for (let weekIndex = 0; weekIndex < MAX_WEEK_COUNT; weekIndex++) {
    calendar[weekIndex] = new Array(DAYS_OF_WEEK.length).fill(BLANK_SPACE);
  }

  const firstDay = new Date(date.getFullYear(), date.getMonth());
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  let weekIndex = 0;
  for (let day = firstDay; day <= lastDay; day.setDate(day.getDate() + 1)) {
    calendar[weekIndex][day.getDay()] = day.getDate();

    if (day.getDay() === SATURDAY) {
      weekIndex++;
    }
  }

  return calendar;
};

const printCalendar = (calendar, date) => {
  printHeader(date);
  printBody(calendar);
};

const printHeader = (date) => {
  const monthString = `${date.getMonth() + 1}月`;
  const yearString = date.getFullYear().toString();
  console.log(
    `${monthString.padStart(CALENDAR_FORMAT_WIDTHS.month)} ${yearString.padEnd(CALENDAR_FORMAT_WIDTHS.year)}`,
  );
  console.log(DAYS_OF_WEEK.join(" ").padEnd(CALENDAR_FORMAT_WIDTHS.wday));
};

const printBody = (calendar) => {
  for (const week of calendar) {
    console.log(
      week
        .map((day) => {
          const dayString = day !== BLANK_SPACE ? day.toString() : "";
          return dayString.padStart(CALENDAR_FORMAT_WIDTHS.day);
        })
        .join(" ")
        .padEnd(CALENDAR_FORMAT_WIDTHS.week),
    );
  }
};

main();
