export interface Trek {
    id: number;
    trekName: string;
    location: string;
    difficulty: string;
    altitude: number;
    duration: number;
}

export const dummyTreks: Trek[] = [
    {
        id: 1,
        trekName: "ABCD Trek Point (Annapurna Base)",
        location: "Pokhara Sanctuary, Gandaki Province, Nepal",
        difficulty: "Moderate",
        altitude: 4130,
        duration: 7,
    },
    {
        id: 2,
        trekName: "Kyanjin Gompa & Langtang Valley",
        location: "Langtang National Park, Rasuwa, Nepal",
        difficulty: "Easy - Moderate",
        altitude: 3870,
        duration: 6,
    },
    {
        id: 3,
        trekName: "Thorong La Alpine Pass",
        location: "Manang to Mustang Border, Nepal",
        difficulty: "Challenging",
        altitude: 5416,
        duration: 13,
    },
    {
        id: 4,
        trekName: "Everest Base Camp Trek",
        location: "Khumbu, Solukhumbu, Nepal",
        difficulty: "Challenging",
        altitude: 5364,
        duration: 14,
    },
    {
        id: 5,
        trekName: "Poon Hill Trek",
        location: "Ghorepani, Gandaki Province, Nepal",
        difficulty: "Easy - Moderate",
        altitude: 3210,
        duration: 4,
    },
    {
        id: 6,
        trekName: "Mardi Himal Trek",
        location: "Kaski, Gandaki Province, Nepal",
        difficulty: "Moderate",
        altitude: 4500,
        duration: 5,
    },
];
