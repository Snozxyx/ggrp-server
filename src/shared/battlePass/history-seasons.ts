export const BP_SEASONS: string[] = [
    "march-season",
    "february-season",
    "may-season",
    "july-season"
]

export const isBattlePassItem = (advancedString: string) => {
    return BP_SEASONS.find(el => el === advancedString) !== undefined;
}