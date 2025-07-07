import { JULY_SEASON } from "./seasons/july";

export const BATTLE_PASS_SEASON = JULY_SEASON;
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