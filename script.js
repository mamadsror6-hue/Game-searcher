const gameNames = [
"Cyberpunk 2077","Elden Ring","GTA V","Red Dead Redemption 2","Minecraft",
"Fortnite","Call of Duty MW3","Warzone","Apex Legends","Valorant",
"CS2","Dota 2","League of Legends","God of War","The Witcher 3",
"Skyrim","Hogwarts Legacy","Starfield","Baldur's Gate 3","Spider-Man 2",
"Assassin's Creed Valhalla","Far Cry 6","Resident Evil 4","FIFA 24","NBA 2K24",
"Rocket League","Terraria","Among Us","Fall Guys","Destiny 2",
"Battlefield 2042","Monster Hunter World","Forza Horizon 5","Gran Turismo 7","Dark Souls 3",
"Bloodborne","Sekiro","Hades","Dead Cells","Cuphead",
"Halo Infinite","Overwatch 2","The Sims 4","Subnautica","Ark Survival",
"No Man's Sky","Rust","DayZ","Payday 3","Watch Dogs Legion",
"Control","Alan Wake 2","Dying Light 2","The Last of Us","Uncharted 4",
"Ghost of Tsushima","Mass Effect","Dragon Age Inquisition","Persona 5","Final Fantasy XV",
"Kingdom Hearts 3","Diablo 4","Borderlands 3","Fallout 4","Outer Worlds",
"Cities Skylines","SimCity","Planet Zoo","Planet Coaster","Kerbal Space Program",
"Stardew Valley","Slay the Spire","Hollow Knight","Undertale","Inside",
"Limbo","It Takes Two","A Way Out","Phasmophobia","Lethal Company",
"Genshin Impact","PUBG","The Division 2","Anthem","Titanfall 2",
"Metro Exodus","Far Cry 5","Hitman 3","Tomb Raider","Just Cause 4",
"Mortal Kombat 1","Tekken 8","Street Fighter 6","Need for Speed Heat","The Crew 2"
];

// Store names for each game
const gameStoreNames = {
    "Cyberpunk 2077": "Steam", "Elden Ring": "Steam", "GTA V": "Rockstar Store",
    "Red Dead Redemption 2": "Steam", "Minecraft": "Minecraft.net",
    "Fortnite": "Epic Games", "Call of Duty MW3": "Steam", "Warzone": "Steam",
    "Apex Legends": "Steam", "Valorant": "Riot Games",
    "CS2": "Steam", "Dota 2": "Steam", "League of Legends": "Riot Games",
    "God of War": "Steam", "The Witcher 3": "Steam",
    "Skyrim": "Steam", "Hogwarts Legacy": "Steam", "Starfield": "Steam",
    "Baldur's Gate 3": "Steam", "Spider-Man 2": "PlayStation Store",
    "Assassin's Creed Valhalla": "Ubisoft Store", "Far Cry 6": "Ubisoft Store",
    "Resident Evil 4": "Steam", "FIFA 24": "Steam", "NBA 2K24": "Steam",
    "Rocket League": "Steam", "Terraria": "Steam", "Among Us": "Steam",
    "Fall Guys": "Steam", "Destiny 2": "Steam",
    "Battlefield 2042": "Steam", "Monster Hunter World": "Steam",
    "Forza Horizon 5": "Xbox / Microsoft Store", "Gran Turismo 7": "PlayStation Store",
    "Dark Souls 3": "Steam", "Bloodborne": "PlayStation Store", "Sekiro": "Steam",
    "Hades": "Steam", "Dead Cells": "Steam", "Cuphead": "Steam",
    "Halo Infinite": "Steam", "Overwatch 2": "Blizzard Battle.net",
    "The Sims 4": "Steam", "Subnautica": "Steam", "Ark Survival": "Steam",
    "No Man's Sky": "Steam", "Rust": "Steam", "DayZ": "Steam",
    "Payday 3": "Steam", "Watch Dogs Legion": "Ubisoft Store",
    "Control": "Steam", "Alan Wake 2": "Epic Games", "Dying Light 2": "Steam",
    "The Last of Us": "Steam", "Uncharted 4": "Steam",
    "Ghost of Tsushima": "Steam", "Mass Effect": "Steam",
    "Dragon Age Inquisition": "Steam", "Persona 5": "Steam",
    "Final Fantasy XV": "Steam", "Kingdom Hearts 3": "Steam",
    "Diablo 4": "Blizzard Battle.net", "Borderlands 3": "Steam",
    "Fallout 4": "Steam", "Outer Worlds": "Steam",
    "Cities Skylines": "Steam", "SimCity": "EA App",
    "Planet Zoo": "Steam", "Planet Coaster": "Steam",
    "Kerbal Space Program": "Steam", "Stardew Valley": "Steam",
    "Slay the Spire": "Steam", "Hollow Knight": "Steam",
    "Undertale": "Steam", "Inside": "Steam", "Limbo": "Steam",
    "It Takes Two": "Steam", "A Way Out": "Steam",
    "Phasmophobia": "Steam", "Lethal Company": "Steam",
    "Genshin Impact": "HoYoverse", "PUBG": "Steam",
    "The Division 2": "Ubisoft Store", "Anthem": "Steam",
    "Titanfall 2": "Steam", "Metro Exodus": "Steam",
    "Far Cry 5": "Ubisoft Store", "Hitman 3": "Steam",
    "Tomb Raider": "Steam", "Just Cause 4": "Steam",
    "Mortal Kombat 1": "Steam", "Tekken 8": "Steam",
    "Street Fighter 6": "Steam", "Need for Speed Heat": "Steam",
    "The Crew 2": "Ubisoft Store"
};

// Store links for each game
const gameStores = {
    "Cyberpunk 2077": "https://store.steampowered.com/app/1091500/Cyberpunk_2077/",
    "Elden Ring": "https://store.steampowered.com/app/1245620/ELDEN_RING/",
    "GTA V": "https://store.rockstargames.com/game/buy-grand-theft-auto-v",
    "Red Dead Redemption 2": "https://store.steampowered.com/app/1174180/Red_Dead_Redemption_2/",
    "Minecraft": "https://www.minecraft.net/en-us/store/minecraft-java-bedrock-edition-pc",
    "Fortnite": "https://www.epicgames.com/fortnite/en-US/home",
    "Call of Duty MW3": "https://store.steampowered.com/app/2519060/Call_of_Duty_Modern_Warfare_III/",
    "Warzone": "https://store.steampowered.com/app/2619580/Call_of_Duty_Warzone/",
    "Apex Legends": "https://store.steampowered.com/app/1172470/Apex_Legends/",
    "Valorant": "https://playvalorant.com/en-us/",
    "CS2": "https://store.steampowered.com/app/730/CounterStrike_2/",
    "Dota 2": "https://store.steampowered.com/app/570/Dota_2/",
    "League of Legends": "https://signup.leagueoflegends.com/en-us/signup/redownload",
    "God of War": "https://store.steampowered.com/app/1593500/God_of_War/",
    "The Witcher 3": "https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/",
    "Skyrim": "https://store.steampowered.com/app/489830/The_Elder_Scrolls_V_Skyrim_Special_Edition/",
    "Hogwarts Legacy": "https://store.steampowered.com/app/990080/Hogwarts_Legacy/",
    "Starfield": "https://store.steampowered.com/app/1716740/Starfield/",
    "Baldur's Gate 3": "https://store.steampowered.com/app/1086940/Baldurs_Gate_3/",
    "Spider-Man 2": "https://store.playstation.com/en-us/concept/10004388",
    "Assassin's Creed Valhalla": "https://store.ubisoft.com/us/assassins-creed-valhalla",
    "Far Cry 6": "https://store.ubisoft.com/us/far-cry-6",
    "Resident Evil 4": "https://store.steampowered.com/app/2050650/Resident_Evil_4/",
    "FIFA 24": "https://store.steampowered.com/app/2195250/EA_SPORTS_FC_24/",
    "NBA 2K24": "https://store.steampowered.com/app/2338770/NBA_2K24/",
    "Rocket League": "https://store.steampowered.com/app/252950/Rocket_League/",
    "Terraria": "https://store.steampowered.com/app/105600/Terraria/",
    "Among Us": "https://store.steampowered.com/app/945360/Among_Us/",
    "Fall Guys": "https://store.steampowered.com/app/1097150/Fall_Guys/",
    "Destiny 2": "https://store.steampowered.com/app/1085660/Destiny_2/",
    "Battlefield 2042": "https://store.steampowered.com/app/1517290/Battlefield_2042/",
    "Monster Hunter World": "https://store.steampowered.com/app/582010/Monster_Hunter_World/",
    "Forza Horizon 5": "https://www.xbox.com/en-US/games/store/forza-horizon-5/9NKX70BBCDRN",
    "Gran Turismo 7": "https://store.playstation.com/en-us/concept/233455217",
    "Dark Souls 3": "https://store.steampowered.com/app/374320/DARK_SOULS_III/",
    "Bloodborne": "https://store.playstation.com/en-us/product/UP9000-CUSA00207_00-BLOODBORNE0000EU",
    "Sekiro": "https://store.steampowered.com/app/814380/Sekiro_Shadows_Die_Twice__GOTY_Edition/",
    "Hades": "https://store.steampowered.com/app/1145360/Hades/",
    "Dead Cells": "https://store.steampowered.com/app/588650/Dead_Cells/",
    "Cuphead": "https://store.steampowered.com/app/268910/Cuphead/",
    "Halo Infinite": "https://store.steampowered.com/app/1240440/Halo_Infinite/",
    "Overwatch 2": "https://overwatch.blizzard.com/en-us/",
    "The Sims 4": "https://store.steampowered.com/app/1222670/The_Sims_4/",
    "Subnautica": "https://store.steampowered.com/app/264710/Subnautica/",
    "Ark Survival": "https://store.steampowered.com/app/346110/ARK_Survival_Evolved/",
    "No Man's Sky": "https://store.steampowered.com/app/496920/No_Mans_Sky/",
    "Rust": "https://store.steampowered.com/app/252490/Rust/",
    "DayZ": "https://store.steampowered.com/app/221100/DayZ/",
    "Payday 3": "https://store.steampowered.com/app/1272080/PAYDAY_3/",
    "Watch Dogs Legion": "https://store.ubisoft.com/us/watch-dogs-legion",
    "Control": "https://store.steampowered.com/app/870780/Control_Ultimate_Edition/",
    "Alan Wake 2": "https://store.epicgames.com/en-US/p/alan-wake-2",
    "Dying Light 2": "https://store.steampowered.com/app/534380/Dying_Light_2_Stay_Human/",
    "The Last of Us": "https://store.steampowered.com/app/1888930/The_Last_of_Us_Part_I/",
    "Uncharted 4": "https://store.steampowered.com/app/1659420/Uncharted_Legacy_of_Thieves_Collection/",
    "Ghost of Tsushima": "https://store.steampowered.com/app/2215430/Ghost_of_Tsushima_DIRECTORS_CUT/",
    "Mass Effect": "https://store.steampowered.com/app/1328670/Mass_Effect_Legendary_Edition/",
    "Dragon Age Inquisition": "https://store.steampowered.com/app/1222690/Dragon_Age_Inquisition/",
    "Persona 5": "https://store.steampowered.com/app/1687950/Persona_5_Royal/",
    "Final Fantasy XV": "https://store.steampowered.com/app/637650/FINAL_FANTASY_XV_WINDOWS_EDITION/",
    "Kingdom Hearts 3": "https://store.steampowered.com/app/997772/KINGDOM_HEARTS_III__Re_Mind/",
    "Diablo 4": "https://us.battle.net/shop/en/product/diablo4",
    "Borderlands 3": "https://store.steampowered.com/app/397540/Borderlands_3/",
    "Fallout 4": "https://store.steampowered.com/app/377160/Fallout_4/",
    "Outer Worlds": "https://store.steampowered.com/app/673950/The_Outer_Worlds/",
    "Cities Skylines": "https://store.steampowered.com/app/255710/Cities_Skylines/",
    "SimCity": "https://www.ea.com/games/simcity",
    "Planet Zoo": "https://store.steampowered.com/app/703080/Planet_Zoo/",
    "Planet Coaster": "https://store.steampowered.com/app/493340/Planet_Coaster/",
    "Kerbal Space Program": "https://store.steampowered.com/app/220200/Kerbal_Space_Program/",
    "Stardew Valley": "https://store.steampowered.com/app/413150/Stardew_Valley/",
    "Slay the Spire": "https://store.steampowered.com/app/646570/Slay_the_Spire/",
    "Hollow Knight": "https://store.steampowered.com/app/367520/Hollow_Knight/",
    "Undertale": "https://store.steampowered.com/app/391540/Undertale/",
    "Inside": "https://store.steampowered.com/app/304430/INSIDE/",
    "Limbo": "https://store.steampowered.com/app/48000/LIMBO/",
    "It Takes Two": "https://store.steampowered.com/app/1426210/It_Takes_Two/",
    "A Way Out": "https://store.steampowered.com/app/1222700/A_Way_Out/",
    "Phasmophobia": "https://store.steampowered.com/app/739630/Phasmophobia/",
    "Lethal Company": "https://store.steampowered.com/app/1966720/Lethal_Company/",
    "Genshin Impact": "https://genshin.hoyoverse.com/en/download",
    "PUBG": "https://store.steampowered.com/app/578080/PUBG_BATTLEGROUNDS/",
    "The Division 2": "https://store.ubisoft.com/us/tom-clancys-the-division-2",
    "Anthem": "https://store.steampowered.com/app/1222730/Anthem/",
    "Titanfall 2": "https://store.steampowered.com/app/1237970/Titanfall_2/",
    "Metro Exodus": "https://store.steampowered.com/app/412020/Metro_Exodus/",
    "Far Cry 5": "https://store.ubisoft.com/us/far-cry-5",
    "Hitman 3": "https://store.steampowered.com/app/1659040/HITMAN_3/",
    "Tomb Raider": "https://store.steampowered.com/app/203160/Tomb_Raider/",
    "Just Cause 4": "https://store.steampowered.com/app/517630/Just_Cause_4/",
    "Mortal Kombat 1": "https://store.steampowered.com/app/1971870/Mortal_Kombat_1/",
    "Tekken 8": "https://store.steampowered.com/app/1778820/TEKKEN_8/",
    "Street Fighter 6": "https://store.steampowered.com/app/1794960/Street_Fighter_6/",
    "Need for Speed Heat": "https://store.steampowered.com/app/1222680/Need_for_Speed_Heat/",
    "The Crew 2": "https://store.ubisoft.com/us/the-crew-2"
};

const games = gameNames.map((name, i) => ({
    name,
    price: `$${(29 + (i % 4) * 10)}.99`,
    image: `https://picsum.photos/seed/${encodeURIComponent(name)}/600/400`,
    store: gameStores[name] || `https://www.google.com/search?q=${encodeURIComponent(name + " buy")}`,
    storeName: gameStoreNames[name] || "Search Online"
}));

function renderGames(list, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    list.forEach(game => {
        container.innerHTML += `
        <div class="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition">
            <img src="${game.image}" class="w-full h-48 object-cover">
            <div class="p-4">
                <h2 class="text-lg font-bold mb-2">${game.name}</h2>
                <p class="text-blue-400 font-bold mb-3">${game.price}</p>
                <a href="${game.store}"
                   target="_blank"
                   class="bg-blue-500 px-4 py-2 rounded">
                   Find Store
                </a>
                <p class="text-gray-400 text-sm mt-2">📥 Download from: <span class="text-white font-semibold">${game.storeName}</span></p>
            </div>
        </div>
        `;
    });
}

function navigate(section) {
    document.getElementById("games").classList.add("hidden");
    document.getElementById("search").classList.add("hidden");
    document.getElementById("support").classList.add("hidden");

    document.getElementById(section).classList.remove("hidden");

    if(section === "games") {
        renderGames(games, "game-container");
    }
}

document.getElementById("searchInput").addEventListener("input", function() {
    const query = this.value.toLowerCase();
    const filtered = games.filter(g => g.name.toLowerCase().includes(query));
    renderGames(filtered, "search-results");
});

window.onload = () => renderGames(games, "game-container");