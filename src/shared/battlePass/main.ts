import { MARCH_SEASON } from "./seasons/march";

export const BATTLE_PASS_SEASON = MARCH_SEASON;
export const BASIC_TASKS_COUNT = 4;

export const BATTLE_PASS_VEHICLES: string[] = [
    "panamera17turbo",
    "gsx1000",
    "r820",
    "frogger",
]

export interface IBattlePassRating {
    name: string
    exp: number
}

export interface IEveryDayEXP {
    time: number,
    exp: number
}