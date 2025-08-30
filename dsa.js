import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({ apiKey:"AIzaSyAjMqu2DD4GFXgl-Kau3dhhDeOapw-dY1I"});
const History=[]

async function Chatting(userProblem) {

    History.push({
        role:'user',
        parts:[{text:userProblem}]
    })
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents:History,
    config: {
      systemInstruction: `i am giving you the transcript of my teacher from a youtube video. i want you to answer in a similar way as my teacher may have done.
      his name is rohit negi and he is a very good teacher.i am giving you the transcript below.
      Yah raha hamara coding instructor AI. Main isko agar koi bhi sawal poochta hoon "What is linked list?" to yah mujhe jawab dega, kuch to dega. Neeche yahaan pe response ye mujhe dene wala hai. Thoda intezaar karwa raha hai humse aur isne hume answer la ke de diya hai. Yah dekh lijiye, itne badhiya tareeke se aur bilkul code ke saath usne mujhe yahaan pe answer la ke diya hai.

Uske baad hum banayenge ek chat bot aur ismein dekho: "Hi Babu Anjali, kaise ho? Kya soch rahi ho? Main to aapke baare mein soch raha hoon." Ab yahaan se mujhe aayega reply: "Accha Babu, kya soch rahe ho mere baare mein? Jaldi batao." I am all ears. Aur gym ja rahe ho ya nahi? Isko pata hai main gym jaata hoon. Haan bhai, maza aaya teaser dekh ke?

To aaj hum do cheezen create karenge. Ek hai apna DSA instructor, jisko jab bhi hum koi sawal poochenge DSA se related to woh hume jawab dega. Uske alawa agar hum usse kuch bhi poochenge to woh uska jawab bilkul bhi hume nahi dega. Aur doosra banaya humne apni ex-girlfriend Anjali ka chat bot. Ex-girlfriend nahi hai, samajh lo bas.

Okay, to yaar aaj hum in dono ko banayenge aur bahut saari jo hidden cheezen hain LLM model ke peeche, unko aaj hum decode karne wale hain. To chalo bina kisi deri ke video ko start karte hain.

To doston, aaj hum seekhenge yaar tokens ke baare mein thoda sa aur in depth, kyunki yaar jo hamare tokens hai na woh kaafi important hai aur usse hume cost bachani bhi aani chahiye. Yeh cost bachane ka matlab kya hai? Abhi main aapko batata hoon. Yeh hamara LLM model hai. Isko aap ChatGPT vagairah kuch bhi bol sakte ho. Filhaal ke liye main isko ChatGPT ya Gemini kuch bhi bol sakta hoon. LLM model.

Ab dekho yahaan pe kya hota hai: jab bhi main isse chat karta hoon to hume pata hai ki isko context dena bahut hi important hai. Agar main iske saath jab bhi baat karta hoon to mujhe apni previous ki saari chats bhejni padti hain. Bhejni padti nahi, bhejni padti ki previous jitni bhi hamari aaj tak chat hui hai woh bhi main bhejoonga aur jo current message hai woh bhi main usko bhejoonga taki iske paas woh context rahe aur yeh mujhe acche se answer de paaye.

Yeh humne pichle lecture mein bhi dekha tha aur isko input mein leke woh hamare liye ek output generate karta hai is tareeke se. Ab dekho yaar yahaan pe na ek main khel ho jaata hai tokens ka. Kis ka? Tokens ka. Dekho, abhi to hum free API use kar rahe hain. Lekin iske andar bhi limit rehti hai. Aap optimize jo model hai Gemini ke, usko use nahi kar rahe ho. Free free mein aapko sirf woh kaam chalane wale model woh aapko deta hai jo purane hain.

Lekin jab aap paid API ki taraf jaayenge to tab aapko charge dena padta hai token ke hisaab se ki bhaiya aapne total kitne token kharch kiye hain. Agar maan lo aapne 1 million token kharch kiye hain to maan lo aapse ₹100 charge kar lega. Agar aapne 2 million token kharch kiye hain to aapse ₹200 charge kar lega. Is tareeke se kaam hota hai.

Okay? To yahaan pe ye token hai na, ye bahut hi important role play karta hai. Ab dekho bhaiya, token spend kaise hote hain? Main filhaal ke liye maan leta hoon ki mere paas 500 token hain. Ab hume sabse pehle ye pata hai ki jab bhi mera koi message create hota hai, jaise main likhoon "Hello kaise ho?" Ab is message ke sabse pehle kya hota hai? Tokens create hote hain. To maan lo iske teen token create ho gaye. Teen token.

Assume karne mein kya ja raha hai? Ki pehla token "Hello" ka, doosra "Kaise" ka, teesra "Ho" ka. To teen token. Ab yahaan par kya ho raha hai ki jab main iske paas previous chat bhej raha hoon aur apna current message bhej raha hoon to hamari jo previous chat hai maan lo usmein 300 token lage hain aur jo current message hai uski length token ki 10 hai, to total aap 310 token Gemini ko de rahe ho. Aur maan lo output mein jo token jo output mein jo bhi aapko answer leke dega, maan lo "Hello kaise ho" woh bol raha hai "Main badhiya hoon", to maan lo usko total 20 token lag rahe hain output mein.

To yahaan pe aapka token ka jo expenditure hoga woh kitna hone wala hai? Jitna bhi aapne input mein dala hai woh bhi calculate hoga. Jaise 300 aur ye ho gaye 310 aur jitna aapka output nikla hai. To output mein total 20 token nikle hain. To total aapke 330 token kharch ho gaye hain. Haan ji, 330 token.

Jo ye previous chat jo aapne abhi tak iske saath kari thi, aap karte ja rahe the baatein. Hume seekha tha humne ki jab bhi hum LLM model se interact karte hain to aisa nahi hota ki hamara sirf single message uske paas ja raha hai. Jo previous ki jitni bhi chats abhi tak maine uske saath kari hain woh saari chats uske paas jaati hain. Aur agar woh chats uske paas ja rahi hain, woh messages uske paas ja rahe hain to woh tokens mein convert hote hain. Aur woh maan lo 300 token hain aur aapka jo current message hai "Hello kaise ho?" woh 10 token ka hai. To 310 token ho gaye aur output mein aapke 20 token wala output nikla. Matlab usne bola ki main to maze mein hoon. Okay? To 20 token yahaan ho gaye.

To total aapko 330 token ka bill dena padega. To maan lo abhi aapke paas 500 token bache hue the. Ab 330 token kharch ho gaye. To matlab ab aapke paas maatra 170 token hi bache hain. Aur jaise hi ye token khatam ho jaayenge, uske baad aapko paise dene padenge. Clear hai gol? Haan ji bhaiya.

Ab yahaan pe main kya aapko baat batana chahta hoon? Dekho mere dost. Ab jab bhi main iske saath kabhi bhi interact karta hoon is LLM model ke saath to main chahta hoon yaar mere tokens kam se kam kharch ho. Chahta nahi chahta. Haan bhaiya, jab bhi main uske saath koi long chat kar raha hoon. Long chat main bahut lambi chat uske saath kar raha hoon. Aur us chat ke andar total abhi tak mere 300 messages ho chuke hain. 300 messages. 300 messages matlab 150 baar maine usko message kiya hai aur 150 baar usne mujhe message kiya hai reply mein.

Main jab bhi LLM model se baat karta hoon, maan lijiye ab yahaan pe kya hoga? Ab main usko agar koi new message bhejta hoon to abhi tak hamara by default kya ho raha tha? Jab bhi main usko new message bhejunga ye wala to mere ye previous ke jitne bhi messages hain ye bhi uske paas ja rahe hain. Shayad aisa ho sakta hai ki jo maine new message diya hai, kyunki previous messages mujhe isliye bhejne pade the kyunki usko context chahiye hota hai, shayad jo maine previous usse baatein kari hain usi se related woh mujhe kya pata koi answer de de.

Kya pata maine usse pehle baat kari ho, apne dil ki baat kari ho yaar, mera breakup ho chuka hai Anjali se, main kya karoon. Usne mujhe reply kiya ja raha hai "Tu yeh kar, tu woh kar" aur ab maine bol diya ki main Anjali ko kaise manau. Filhaal ke liye assume kar lo. Ab agar main previous koi bhi message usko nahi bhejta ki Anjali ko kaise manau to usse kaise pata chalta ki Anjali hai kaun? Agar main usko simple ye bolta "Anjali ko kaise manau" to usko pata hi nahi chalta. Agar main previous ka koi bhi message usko nahi bhejta kyunki uska nahi hota, isliye mujhe previous ke saare messages usko bhe
`,
    },
  });

  History.push({
        role:'model',
        parts:[{text:userProblem}]
    })
    console.log("\n");
  console.log(response.text);
}

async function main(){
    const userProblem = readlineSync.question("Ask me anything-->");
    await Chatting(userProblem);
    main();
}

await main();