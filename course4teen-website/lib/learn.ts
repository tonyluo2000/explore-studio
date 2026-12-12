/**
 * "What We Learned in Python" and "What We Discovered" pages, one entry per
 * session.
 *
 * Every entry follows the same seven-part Python Notes pattern as the
 * student Course Kit's `lessons/sessions/sNN/student/python-notes.md`, and
 * mirrors that file (or, where `sourceFile` is set, is grounded in that
 * student file instead). Discovery is optional and only exists where a session has
 * an honest real-world connection. Add a session here when its notes are
 * written; do not add empty placeholders.
 */

export type TermMeaning = { term: string; meaning: string };

export type SessionLearning = {
  /** Session id, e.g. "S02". Must exist in `classSessions`. */
  id: string;
  /**
   * Course Kit file these notes follow, inside `lessons/sessions/sNN/student/`.
   * Defaults to `python-notes.md`; set it for sessions whose notes are grounded
   * in another student file because no `python-notes.md` exists yet.
   */
  sourceFile?: string;
  /** 1. Python concept */
  concepts: TermMeaning[];
  /** 2. Code we wrote */
  code: string;
  runCommand?: string;
  output: string;
  /** 3. What the code means: one row per important line. */
  meanings: TermMeaning[];
  /** 4. Why programmers use this, including uses outside Explore Studio. */
  why: string[];
  /** 5. What we debugged */
  debugged: { broken: string; error: string; explanation: string; fixed: string };
  /** 6. Key Python words */
  keyWords: TermMeaning[];
  /** 7. Try it yourself */
  tryIt: string[];
  /** Optional real-world Discovery, with fiction and fact kept apart. */
  discovery?: {
    topic: string;
    inNovasWorld: string[];
    inOurWorld: string[];
    question: string;
  };
};

export const learnSessions: SessionLearning[] = [
  {
    id: "S01",
    concepts: [
      { term: "print(...)", meaning: "Shows a value as output in the terminal." },
      {
        term: "string",
        meaning:
          "A piece of text, written inside matching quotation marks: \"like this\" or 'like this'.",
      },
      {
        term: "running a file",
        meaning: "Asking Python to follow the file's instructions from top to bottom.",
      },
    ],
    code: `print("The crystal lantern glows beside the path.")
print("A small robot waits by the landing pad.")
print("Tall stones circle an empty clearing.")`,
    runCommand: "python lessons/sessions/s01/student/starter.py",
    output: `The crystal lantern glows beside the path.
A small robot waits by the landing pad.
Tall stones circle an empty clearing.`,
    meanings: [
      { term: "print(", meaning: "“Show something in the terminal.”" },
      {
        term: "\"The crystal lantern glows beside the path.\"",
        meaning:
          "A string: the exact text to show. The quotes mark where it starts and ends. They are not printed.",
      },
      { term: ")", meaning: "The end of what print should show." },
      {
        term: "Three print lines",
        meaning: "Python runs them in order, so three lines of output appear in the same order.",
      },
    ],
    why: [
      "Output is how a program tells you what it is doing. Programmers use print to show results, check that code ran, and hunt for bugs.",
      "Almost every program works with text, so strings appear in nearly all Python code, far beyond games.",
    ],
    debugged: {
      broken: `print("The lantern flickers near the pond.')`,
      error: "SyntaxError: unterminated string literal (detected at line 1)",
      explanation:
        "The string starts with a double quote but ends with a single quote. Python keeps looking for a matching double quote and reaches the end of the line without finding one.",
      fixed: `print("The lantern flickers near the pond.")`,
    },
    keyWords: [
      { term: "print", meaning: "A built-in Python function that shows output." },
      { term: "string", meaning: "Text inside matching quotation marks." },
      { term: "quotation marks", meaning: "\" or '. The opening and closing marks must match." },
      { term: "output", meaning: "What a program shows when it runs." },
      { term: "SyntaxError", meaning: "Python cannot read the code because it breaks a writing rule." },
    ],
    tryIt: [
      "Add a fourth observation that uses single quotes: print('...').",
      "Predict what happens if you delete the closing ). Run it and compare.",
      "Print a string that contains an apostrophe, like \"Nova's map\". Which quotation marks make that work?",
    ],
  },
  {
    id: "S02",
    concepts: [
      { term: "variable", meaning: "A name that stores a value, so you can use the value later." },
      {
        term: "assignment",
        meaning: "Uses = to store a value under a name. In Python, = means “store this”, not “is equal to”.",
      },
      { term: "string", meaning: "Text in quotation marks, like \"Moon Compass\"." },
      { term: "integer", meaning: "A whole number with no quotation marks, like 240." },
      {
        term: "coordinates",
        meaning: "Numbers that describe a position. On the Trail screen, x is left/right and y is up/down.",
      },
    ],
    code: `object_name = "Moon Compass"
x = 240
y = 180
color = "purple"

print(object_name)
print(x, y)
print(color)`,
    runCommand: "python lessons/sessions/s02/student/starter.py",
    output: `Moon Compass
240 180
purple`,
    meanings: [
      {
        term: "object_name = \"Moon Compass\"",
        meaning: "Store the string \"Moon Compass\" under the variable name object_name.",
      },
      { term: "x = 240", meaning: "Store the integer 240 under the variable name x." },
      { term: "y = 180", meaning: "Store the integer 180 under the variable name y." },
      { term: "color = \"purple\"", meaning: "Store the string \"purple\" under the variable name color." },
      {
        term: "print(object_name)",
        meaning: "Show the value stored in object_name. No quotes, so Python uses the variable, not the word.",
      },
      { term: "print(x, y)", meaning: "Show both values on one line, separated by a space: 240 180." },
    ],
    why: [
      "Variables let a program remember information and reuse it by name. Change the value in one place and everything that uses the name follows.",
      "Integers can be compared and calculated with; text stored as a string cannot.",
      "Outside Explore Studio: a map app stores your location as numeric coordinates, a spreadsheet stores values under column names, and a science experiment stores measurements in variables.",
    ],
    debugged: {
      broken: `x = "240"
print(x + 100)`,
      error: "TypeError: can only concatenate str (not \"int\") to str",
      explanation:
        "\"240\" is text, not a number, so Python cannot add 100 to it. The object file has the same rule: x: \"240\" fails validation because the package needs an integer.",
      fixed: `x = 240
print(x + 100)  # 340`,
    },
    keyWords: [
      { term: "variable", meaning: "A name that stores a value." },
      { term: "value", meaning: "The data stored, like 240 or \"purple\"." },
      { term: "assignment, =", meaning: "Storing a value under a variable name." },
      { term: "string", meaning: "Text inside matching quotation marks." },
      { term: "integer", meaning: "A whole number, written without quotes." },
      { term: "coordinates", meaning: "Numbers that describe a position, like x and y." },
      { term: "TypeError", meaning: "Python was asked to combine values of types that do not fit together." },
    ],
    tryIt: [
      "Predict, then test: what moves when you change x = 240 to x = 340?",
      "Add print(type(x)) and print(type(color)) to the starter. What does Python say each type is?",
      "In my-explore-world/explorer.py and companion.py, replace every TODO with concrete choices for your own Explorer and Companion (or check your existing values, if you set these up before), then run both files and confirm your own values appear in the output.",
    ],
    discovery: {
      topic: "Coordinates, maps, and navigation",
      inNovasWorld: [
        "The Moon Compass is a fictional exploration tool: the expedition's first instrument in the story.",
        "In the program, it is a world object you placed with two integers, x and y.",
      ],
      inOurWorld: [
        "Coordinates are numbers that describe a position.",
        "Maps use coordinate systems too. Latitude says how far north or south of the equator a place is; longitude says how far east or west of the prime meridian. The Statue of Liberty is near 40.7° N, 74.0° W.",
        "On most maps north is up, so latitude grows as you go up. On a computer screen, y grows as you go down.",
        "Before GPS, navigators used maps, magnetic compasses, the positions of the Sun and stars, and careful records of speed, direction, and time.",
        "A magnetic compass needle lines up with Earth's magnetic field, so it points roughly north. Magnetic north is not exactly the same place as the geographic North Pole.",
      ],
      question:
        "What do coordinates describe? How is Nova's Moon Compass different from a real magnetic compass?",
    },
  },
  {
    id: "S03",
    sourceFile: "task-card.md",
    concepts: [
      {
        term: "f-string",
        meaning: "A string with an f right before the opening quote. Python fills in variables placed inside it.",
      },
      {
        term: "braces { }",
        meaning: "Curly braces inside an f-string mark where a variable's value goes.",
      },
      {
        term: "substitution",
        meaning: "Python replaces {object_name} with the value stored in object_name: Moon Compass.",
      },
      {
        term: "near vs. interacted",
        meaning:
          "near_message is the clue that appears when the player approaches. interacted_message is the reveal that appears after E is pressed nearby.",
      },
    ],
    code: `object_name = "Moon Compass"
near_message = f"The {object_name} needle trembles toward the dark trees."
interacted_message = f"The {object_name} points past the trees to a guide's lantern!"

print(near_message)
print(interacted_message)`,
    runCommand: "python lessons/sessions/s03/student/starter.py",
    output: `The Moon Compass needle trembles toward the dark trees.
The Moon Compass points past the trees to a guide's lantern!`,
    meanings: [
      {
        term: "near_message = f\"{object_name}\"",
        meaning:
          "The starter's unfinished line. Before you add a clue, the starter prints only Moon Compass on its first line.",
      },
      {
        term: "f\"The {object_name} needle trembles toward the dark trees.\"",
        meaning:
          "The f makes this an f-string. {object_name} becomes Moon Compass; the rest is your clue text.",
      },
      {
        term: "interacted_message = f\"...\"",
        meaning: "The reveal line, built the same way. It is the second line printed.",
      },
      {
        term: "print(near_message)",
        meaning: "Shows the finished clue, with the object name already filled in.",
      },
      {
        term: "when_near / when_interacted",
        meaning:
          "The YAML fields in objects/compass.yaml. Copy near_message's text into when_near and interacted_message's text into when_interacted. YAML gets plain text, with no braces.",
      },
    ],
    why: [
      "f-strings build a message from values you already have. Change object_name once and every message that uses it follows.",
      "They keep text readable: you see the whole sentence, with each variable right where its value will appear.",
      "Outside Explore Studio: an app greeting \"Welcome back, Sam!\", a score line in a game, or a weather report that fills in today's temperature are all built the same way.",
    ],
    debugged: {
      broken: `near_message = f"The {object_name needle begins to shimmer."`,
      error: "SyntaxError: invalid syntax. Perhaps you forgot a comma?",
      explanation:
        "The closing } after object_name is missing, so Python reads the rest of the line as code instead of text, and that code makes no sense. The error above is from Python 3.13; other versions may word the message differently, but it is always a SyntaxError on the f-string line.",
      fixed: `near_message = f"The {object_name} needle begins to shimmer."`,
    },
    keyWords: [
      { term: "f-string", meaning: "A string starting with f\" that can contain {variables}." },
      { term: "braces", meaning: "The curly brackets { and }. Every opening { needs a closing }." },
      { term: "substitution", meaning: "Replacing a variable name with its value." },
      { term: "when_near", meaning: "The YAML field shown when the player approaches." },
      { term: "when_interacted", meaning: "The YAML field shown after E is pressed nearby." },
      { term: "SyntaxError", meaning: "Python cannot read the code because it breaks a writing rule." },
    ],
    tryIt: [
      "Predict, then test: change object_name to \"Star Map\". What changes in both printed lines?",
      "Remove the f before the opening quote, run the file, and compare the output. What happens to the braces?",
      "If the two YAML message values were swapped, what would a player see when moving near? When pressing E?",
      "Write a second, harder clue that hints at the same reveal with less detail.",
    ],
  },
  {
    id: "S04",
    sourceFile: "task-card.md",
    concepts: [
      {
        term: "function",
        meaning: "A named, reusable set of steps. Define it once, then call it as many times as you need.",
      },
      {
        term: "def",
        meaning: "The keyword that defines a function: def, the function name, parentheses, then a colon.",
      },
      {
        term: "parameter",
        meaning: "The name in the definition's parentheses. In def greet(name):, name is the parameter.",
      },
      {
        term: "argument",
        meaning: "The value in a call's parentheses. In greet(\"Ari\"), \"Ari\" is the argument, and it becomes name.",
      },
      {
        term: "Python to the world",
        meaning:
          "greet(name) runs on your computer. The guide's greeting in the Trail is plain text in the YAML greeting field.",
      },
    ],
    code: `def greet(name):
    place = "Moonlit Trail"
    print(f"Welcome to {place}, {name}!")


greet("Ari")
greet("Sam")`,
    runCommand: "python lessons/sessions/s04/student/starter.py",
    output: `Welcome to Moonlit Trail, Ari!
Welcome to Moonlit Trail, Sam!`,
    meanings: [
      {
        term: "def greet(name):",
        meaning:
          "Defines a function named greet with one parameter, name. Defining it does not run it; nothing prints yet.",
      },
      {
        term: "place = \"Moonlit Trail\"",
        meaning:
          "The first body line. In the starter it says \"TODO: name your setting\" until you replace it with your setting name.",
      },
      {
        term: "print(f\"Welcome to {place}, {name}!\")",
        meaning:
          "Uses the value inside the function: {name} becomes whatever argument the call sent in. Both body lines are indented by the same four spaces.",
      },
      {
        term: "greet(\"Ari\")",
        meaning: "A call. It runs the body with name set to \"Ari\" and prints the first line.",
      },
      {
        term: "greet(\"Sam\")",
        meaning: "Your second call, with a name you choose. Same body, different argument, different line.",
      },
      {
        term: "greeting:",
        meaning:
          "The YAML field in character/guide.yaml. One sentence that tells who the guide is, what the trail problem is, and what help it needs. Press E beside the Moonlit Guide to see it in the speech bubble.",
      },
    ],
    why: [
      "Functions let you write a set of steps once and reuse it. Fix or change the body, and every call gets the change.",
      "Parameters make one function work for many values: the same greet body welcomes Ari, Sam, or anyone else.",
      "Outside Explore Studio: a game that greets each player by name, or an app that sends \"Happy birthday\" to whoever's birthday it is, calls one function with a different argument each time.",
    ],
    debugged: {
      broken: `greet()`,
      error: "TypeError: greet() missing 1 required positional argument: 'name'",
      explanation:
        "greet has one parameter, name, so every call needs one argument to fill it. greet() sends none. Read the final traceback line for the error type, then move upward to the first line naming starter.py to find the line number. Fix the call; do not remove or add a parameter to hide the error.",
      fixed: `greet("Kai")`,
    },
    keyWords: [
      { term: "function", meaning: "A named, reusable set of steps." },
      { term: "def", meaning: "The keyword that starts a function definition." },
      { term: "parameter", meaning: "The name in a definition's parentheses that receives a value." },
      { term: "argument", meaning: "The value placed in a call's parentheses." },
      { term: "call", meaning: "Using a function's name with parentheses to run its body." },
      { term: "indentation", meaning: "The four spaces that put lines inside the function body." },
      { term: "traceback", meaning: "Python's error report: the error type on the last line, and the file and line above it." },
    ],
    tryIt: [
      "Predict, then test: add greet(\"Kai\"). What exact line will it print?",
      "Change place to your own setting name. How many printed lines change?",
      "Remove the four spaces before the print line, run the file, and read the error. Then put them back.",
      "Rewrite the guide's YAML greeting in one sentence using your three voice words, then read it in the speech bubble.",
    ],
  },
  {
    id: "S05",
    sourceFile: "task-card.md",
    concepts: [
      {
        term: "list",
        meaning: "One value that holds several items in order, written inside square brackets [ ] with commas between the items.",
      },
      {
        term: "index",
        meaning: "An item's position number. Python counts from 0, so the first item is [0] and the second is [1].",
      },
      {
        term: "[-1]",
        meaning: "A negative index counts from the end. dialogue[-1] is always the final item, however long the list is.",
      },
      {
        term: "len(...)",
        meaning: "Counts the items in a list. A three-line conversation has len(dialogue) equal to 3.",
      },
      {
        term: "Python to the world",
        meaning:
          "The dialogue list runs on your computer. The guide's lines in the Trail are plain text in the YAML conversation field, in the same order.",
      },
    ],
    code: `dialogue = [
    "Guide: The dark stretch past the ridge won't clear.",
    "Guide: Three old marker-lights never burned out.",
    "Guide: Find those three lights and lead me home.",
]

print(dialogue[0])
print(dialogue[-1])
print(len(dialogue))`,
    runCommand: "python lessons/sessions/s05/student/starter.py",
    output: `Guide: The dark stretch past the ridge won't clear.
Guide: Find those three lights and lead me home.
3`,
    meanings: [
      {
        term: "dialogue = [",
        meaning: "Starts a list named dialogue. Everything up to the closing ] is one value: the whole conversation.",
      },
      {
        term: "\"Guide: The dark stretch past the ridge won't clear.\",",
        meaning:
          "Item 0, the situation. Each line is a string, and a comma separates it from the next item. In the starter it says \"TODO: write an opening line\" until you write your own.",
      },
      {
        term: "\"Guide: Three old marker-lights never burned out.\",",
        meaning: "Item 1, the optional middle clue. A two-line conversation leaves it out.",
      },
      {
        term: "\"Guide: Find those three lights and lead me home.\",",
        meaning: "The final item, the task: what the explorer should do next.",
      },
      {
        term: "print(dialogue[0])",
        meaning: "Shows the first line. The square brackets after a list name pick one item by its index.",
      },
      {
        term: "print(dialogue[-1])",
        meaning: "Shows the final line. -1 still works if the list has two lines instead of three.",
      },
      {
        term: "print(len(dialogue))",
        meaning: "Shows how many lines the list holds. The starter already prints this, so before your changes it prints 2.",
      },
      {
        term: "conversation:",
        meaning:
          "The YAML field in character/guide.yaml: the same 2–3 spoken lines, in the same order, without the \"Guide: \" label. Press E beside the Moonlit Guide once per line to see each one in the speech bubble.",
      },
    ],
    why: [
      "Lists keep related values together and in order, so one name can hold a whole conversation instead of three separate variables.",
      "Indexes let you reach any position directly, and [-1] always reaches the end, even when the list grows or shrinks.",
      "Outside Explore Studio: a music playlist, the messages in a group chat, and the lines a game character says are all ordered lists. Play them in a different order and the meaning changes.",
    ],
    debugged: {
      broken: `print(dialogue[3])`,
      error: "IndexError: list index out of range",
      explanation:
        "A three-line list has items at positions 0, 1, and 2. There is no position 3, so Python stops with an IndexError. Read the final traceback line for the error type, then move upward to the line naming starter.py. Use dialogue[-1] for the final line: it is correct for two lines or three.",
      fixed: `print(dialogue[-1])`,
    },
    keyWords: [
      { term: "list", meaning: "An ordered collection of items inside square brackets." },
      { term: "item", meaning: "One value stored in a list." },
      { term: "index", meaning: "An item's position number, starting at 0." },
      { term: "zero-based", meaning: "Counting positions from 0, not 1." },
      { term: "negative index", meaning: "A position counted from the end: -1 is the final item." },
      { term: "len", meaning: "The function that counts a list's items." },
      { term: "IndexError", meaning: "Python's error for asking for a position the list does not have." },
    ],
    tryIt: [
      "Predict, then test: what does print(dialogue[1]) show for your conversation?",
      "Swap two lines, predict how the story changes, run it, then restore the situation → clue → task order.",
      "Remove the middle line. What does len(dialogue) print now, and does dialogue[-1] still show your final line?",
      "In the Trail, press E once more after the final line. Which line comes next, and does M05 stay complete?",
    ],
  },
  {
    id: "S06",
    sourceFile: "task-card.md",
    concepts: [
      {
        term: "dictionary",
        meaning:
          "One object record made of key-value pairs. Each key names a property such as name, x, y, or color.",
      },
      {
        term: "list of dictionaries",
        meaning:
          "An ordered collection of object records. In this lesson, one list holds exactly three dictionaries.",
      },
      {
        term: "key lookup",
        meaning:
          'Square brackets retrieve one property by its key: object_record["x"] gets that record\'s x value.',
      },
      {
        term: "for loop",
        meaning:
          "Repeats the same indented steps once for each item in a collection, in order.",
      },
      {
        term: "Python to the world",
        meaning:
          "The Python records are a planning inventory. The validated package YAML supplies the values the Trail actually loads.",
      },
    ],
    code: `objects = [
    {"name": "Sun Seed", "x": 180, "y": 180, "color": "gold"},
    {"name": "Rain Bell", "x": 380, "y": 300, "color": "blue"},
    {"name": "Wind Flower", "x": 620, "y": 420, "color": "pink"},
]

for object_record in objects:
    print(
        object_record["name"],
        object_record["x"],
        object_record["y"],
        object_record["color"],
    )`,
    runCommand: "python lessons/sessions/s06/student/starter.py",
    output: `Sun Seed 180 180 gold
Rain Bell 380 300 blue
Wind Flower 620 420 pink`,
    meanings: [
      {
        term: "objects = [",
        meaning: "Starts one ordered list. Its three items are the three object dictionaries below it.",
      },
      {
        term: '{"name": "Sun Seed", "x": 180, "y": 180, "color": "gold"}',
        meaning:
          "One dictionary: a complete record for one object. Colons connect each property key to its value.",
      },
      {
        term: "for object_record in objects:",
        meaning:
          "Starts one plain loop. On the first iteration object_record is the Sun Seed dictionary, then Rain Bell, then Wind Flower.",
      },
      {
        term: 'object_record["x"]',
        meaning:
          "Looks up the value stored under the x key in the current dictionary. On the first iteration it is 180.",
      },
      {
        term: "four indented lookups",
        meaning:
          "The loop prints the current record's name, x, y, and color on one inventory line, then repeats for the next record.",
      },
      {
        term: "objects/*.yaml",
        meaning:
          "The package files receive the intended plain values. Python does not run inside the package; the validator checks the YAML before the Trail loads it.",
      },
    ],
    why: [
      "A dictionary keeps the properties of one thing together. A list keeps several related things together and preserves their order.",
      "A for loop applies the same work to every record, so the inventory needs one block instead of three repeated print statements.",
      "Outside Explore Studio, programs use lists of records for contacts, products, observations, and map locations. A validated data file can then carry those planned values into another system.",
    ],
    debugged: {
      broken: `broken_record = {
    "name": "Wind Flower",
    "x": 520,
    "color": "pink",
}

print(broken_record["y"])`,
      error: "KeyError: 'y'",
      explanation:
        "The lookup asks for the y property, but that key is missing from the dictionary. Python raises KeyError instead of inventing a value. Add the missing property before reading it.",
      fixed: `broken_record = {
    "name": "Wind Flower",
    "x": 520,
    "y": 240,
    "color": "pink",
}

print(broken_record["y"])`,
    },
    keyWords: [
      { term: "dictionary", meaning: "A collection of key-value pairs inside braces { }." },
      { term: "key", meaning: "The name of one property, such as \"x\" or \"color\"." },
      { term: "value", meaning: "The data stored for a key, such as 180 or \"gold\"." },
      { term: "lookup", meaning: "Reading a value with square brackets and a key." },
      { term: "for", meaning: "The keyword that starts a loop over a collection." },
      { term: "iteration", meaning: "One pass through a loop for one item." },
      { term: "KeyError", meaning: "Python's error for looking up a key a dictionary does not have." },
      { term: "YAML", meaning: "The package data format that supplies the Trail's validated runtime values." },
    ],
    tryIt: [
      "Trace only the first iteration on paper: which record is object_record, what is object_record[\"x\"], and what exact line prints?",
      "Predict the three output lines, run the starter, and compare them in list order.",
      "Temporarily remove y from one record, predict the error, run it, then restore the property.",
      "Match each Python record to its YAML object file and explain which side plans the data and which side drives the visible Trail.",
    ],
  },
  {
    id: "S07",
    sourceFile: "task-card.md",
    concepts: [
      { term: "Boolean", meaning: "A value with two possibilities: True or False, written with capital first letters." },
      { term: "state", meaning: "The value a variable holds at one moment. is_on models whether our lantern is on." },
      { term: "assignment", meaning: "The equals sign stores a value. Assigning True changes the local state." },
      { term: "toggle sequence", meaning: "Predict False → True → False → True, matching OFF → ON → OFF → ON." },
      { term: "Python → YAML → Trail", meaning: "Local Python models the idea. YAML declares toggle.off_color and toggle.on_color. Trail owns runtime session state; every toggle starts off." },
    ],
    code: `off_color = "blue"
on_color = "gold"

is_on = False
print(is_on, off_color)

is_on = True
print(is_on, on_color)`,
    runCommand: "python lessons/sessions/s07/student/starter.py",
    output: `False blue
True gold`,
    meanings: [
      { term: 'off_color = "blue"', meaning: "Stores the color label for the off observation." },
      { term: 'on_color = "gold"', meaning: "Stores the color label for the on observation." },
      { term: "is_on = False", meaning: "Sets the local Boolean state to False." },
      { term: "print(is_on, off_color)", meaning: "Reads and prints the state and off color; it does not change either value." },
      { term: "is_on = True", meaning: "Changes the local variable to True before the second observation." },
      { term: "print(is_on, on_color)", meaning: "Prints True gold after the repair. Printing a color string does not mutate is_on." },
    ],
    why: [
      "Represent two states with a Boolean variable and predict how assignment changes that state.",
      "Programs use Boolean state to model a light, a saved setting, or whether an action has happened.",
      "The Sky Lantern signals toward the hidden gate. M07 completes after the toggle changes at least once. Final ON/gold is a story target confirmed by observation, not mission-checked.",
    ],
    debugged: {
      broken: `is_on = False
print(is_on, on_color)`,
      error: "False gold (no Python exception)",
      explanation: "The starter's second line prints gold but leaves is_on = False. Printing on_color does not change state. Repair the assignment before printing; local Python does not control Trail state.",
      fixed: `is_on = True
print(is_on, on_color)`,
    },
    keyWords: [
      { term: "Boolean", meaning: "The two-value type used for True and False." },
      { term: "True", meaning: "The Boolean value modeling ON in this lesson." },
      { term: "False", meaning: "The Boolean value modeling OFF in this lesson." },
      { term: "assignment", meaning: "Storing a value using =." },
      { term: "state", meaning: "A value at a particular moment." },
    ],
    tryIt: [
      "Predict all four rows before running: start False/blue, then True/gold, False/blue, True/gold.",
      "Run the starter, explain False gold, repair only the second assignment, and check False blue then True gold.",
      "Validate the package, then interact three times in the Trail. Does M07 remain complete when the lantern is OFF after interaction 2?",
      "Explain the boundary: Python models state, YAML declares colors, and Trail owns runtime session state. Leave the lantern ON/gold for the story and ask your teacher to observe it.",
    ],
  },
  {
    id: "S08",
    sourceFile: "task-card.md",
    concepts: [
      { term: "condition", meaning: "A test that evaluates to True or False." },
      { term: "if", meaning: "Runs its block when the condition is True." },
      { term: "else", meaning: "Runs its block when the condition is False." },
      { term: "return", meaning: "Gives the selected response back to the caller and ends the function." },
    ],
    code: `def guardian_response(is_on):
    if is_on:
        return "The portal is glowing!"
    else:
        return "The portal is sleeping."


print(guardian_response(False))
print(guardian_response(True))`,
    runCommand: "python lessons/sessions/s08/student/starter.py",
    output: `The portal is sleeping.
The portal is glowing!`,
    meanings: [
      { term: "guardian_response(is_on)", meaning: "Receives the Boolean state as an argument." },
      { term: "if is_on:", meaning: "Selects the glowing response when the argument is True." },
      { term: "else:", meaning: "Selects the sleeping response when the argument is False." },
      { term: "print(guardian_response(False))", meaning: "Calls the function with False and prints the line it returns." },
    ],
    why: [
      "A single condition lets the same function choose between two responses.",
      "Testing both inputs reveals a swapped pair of responses even when Python runs without errors.",
      "Python models the branch. The package's respond_to_toggle links the Guardian to the Sky Switch. The Trail reads its own switch state to select when_off or when_on.",
    ],
    debugged: {
      broken: "if not is_on:",
      error: "The glowing response prints first, even though the first input is False.",
      explanation: "not turns False into True, so the first call enters the if block. Test is_on directly to make True choose the glowing response.",
      fixed: "if is_on:",
    },
    keyWords: [
      { term: "branch", meaning: "One of the possible paths through a decision." },
      { term: "not", meaning: "Reverses a Boolean value." },
      { term: "if", meaning: "Introduces the condition and its True branch." },
      { term: "else", meaning: "Introduces the fallback branch." },
    ],
    tryIt: [
      "Predict both outputs before running the starter.",
      "Repair only the condition. Run both cases again and explain which line each call returns.",
      "Talk to the Guardian with the switch off, flip the Sky Switch, then talk again. Record both responses and look for Responses 2 / 2.",
    ],
  },
  {
    id: "S09",
    sourceFile: "task-card.md",
    concepts: [
      { term: "integer counter", meaning: "A whole-number value that records how many actions have happened. Start count at 0." },
      { term: "update", meaning: "count = count + 1 reads the old value, adds one, and stores the new value." },
      { term: "loop", meaning: "Repeats the indented update once for each value supplied by range." },
      { term: "off-by-one", meaning: "Doing one update too few or too many, so success happens one step too early or late." },
      { term: "assertion", meaning: "assert count == goal checks the expected final count. A false check raises AssertionError; a true check is silent." },
    ],
    code: `goal = 3
count = 0

for interaction_number in range(1, goal + 1):
    count = count + 1
    print(interaction_number, count)

assert count == goal`,
    runCommand: "python lessons/sessions/s09/student/starter.py",
    output: `1 1
2 2
3 3`,
    meanings: [
      { term: "goal = 3", meaning: "Stores the intended number of actions as an integer." },
      { term: "count = 0", meaning: "No actions have happened yet." },
      { term: "range(1, goal + 1)", meaning: "Supplies 1, 2, 3. range stops before its second number, so the stop value must be 4." },
      { term: "count = count + 1", meaning: "Each pass changes the state: 0 → 1 → 2 → 3." },
      { term: "assert count == goal", meaning: "Checks that the loop produced exactly the expected count. It catches the shortened loop ending at 2." },
    ],
    why: [
      "Counters track repeated actions, such as completed tasks. A loop keeps the update consistent on every pass.",
      "Predict interaction 3 as the first success. Interaction 2 is one spark short. One basic assertion protects the expected local final count.",
      "The canonical starter already has the correct loop and leaves the assertion for you. Add it, then temporarily shorten the range to create the deliberate bug.",
      "Local Python models repeated counting and update logic. Package YAML declares counter.goal and counter.when_goal_reached. Trail owns the actual interaction count during the session; student Python does not execute inside Trail.",
      "The powered Storm Engine prepares the observatory for the next readiness check in the story. This session does not save charging state into a later Trail.",
    ],
    debugged: {
      broken: "for interaction_number in range(1, goal):",
      error: "For goal 3, only counts 1 and 2 print. The added assertion raises AssertionError.",
      explanation: "The stop value is excluded. Restore goal + 1 for exactly three updates, rerun, and explain why the assertion now passes silently.",
      fixed: "for interaction_number in range(1, goal + 1):",
    },
    keyWords: [
      { term: "integer", meaning: "A whole number, such as 0, 1, 2, or 3." },
      { term: "assignment", meaning: "Stores a value under a variable name." },
      { term: "for", meaning: "Repeats an indented block for each supplied value." },
      { term: "assert", meaning: "Checks a claim about expected behavior." },
    ],
    tryIt: [
      "Predict counts after interactions 1, 2, 3, and 4. Circle the first success interaction before running anything.",
      "Run the starter, write one assertion, shorten the loop, predict and observe the failure, then repair the stop value and rerun.",
      "Validate the package and launch the task-card Trail command. Press E once at a time: at count 2 the mission is incomplete; at count 3 it completes. A later press keeps completion and continues counting.",
      "Explain why the assertion protects the expected count, and which state belongs to local Python, YAML, and Trail.",
    ],
  },
  {
    id: "S10",
    concepts: [
      { term: "function", meaning: "A named block of code that can receive inputs and produce a result." },
      { term: "return", meaning: "Sends a value back to the code that called the function." },
      { term: ">=", meaning: "Means greater than or equal to. Equality is included, so the exact goal is True." },
      { term: "boundary case", meaning: "A value at or immediately beside the point where a rule changes result." },
      { term: "assertion", meaning: "Executable evidence that a result matches the value you expected." },
    ],
    code: `def at_goal(count, goal):
    return count >= goal


goal = 3
print(at_goal(goal - 1, goal))
print(at_goal(goal, goal))
print(at_goal(goal + 1, goal))

assert at_goal(goal - 1, goal) is False
assert at_goal(goal, goal) is True
assert at_goal(goal + 1, goal) is True`,
    runCommand: "python lessons/sessions/s10/student/starter.py",
    output: `False
True
True`,
    meanings: [
      { term: "def at_goal(count, goal):", meaning: "Defines a function with the current count and the target goal as inputs." },
      { term: "return count >= goal", meaning: "Returns True when count is equal to or greater than goal; otherwise it returns False." },
      { term: "goal - 1", meaning: "One below the boundary. For goal 3, count 2 returns False." },
      { term: "goal", meaning: "The exact boundary. For goal 3, count 3 returns True because >= includes equality." },
      { term: "goal + 1", meaning: "One above the boundary. For goal 3, count 4 returns True." },
    ],
    why: [
      "Predict all three results before revealing or running the comparison. That makes the program a test of your reasoning instead of a source of answers.",
      "Threshold checks appear in battery meters, scores, inventory levels, ages, temperatures, and many other programs. The exact boundary decides whether just enough counts.",
      "Three assertions preserve evidence for below, exact, and above the goal. A passing assertion is silent; a false assertion raises AssertionError.",
      "Local Python models the rule. Declarative YAML links the Weather Reader to the same-package counter and stores its two responses. Trail owns the fresh interaction state and evaluates the counter's authored goal; it never runs this Python file.",
    ],
    debugged: {
      broken: "return count > goal",
      error: "The exact-goal assertion fails: at_goal(3, 3) returns False.",
      explanation: "> excludes equality. The below-goal and above-goal cases still agree with their assertions, so the exact-goal case is the evidence that exposes this boundary bug.",
      fixed: "return count >= goal",
    },
    keyWords: [
      { term: "comparison", meaning: "An expression such as count >= goal that evaluates to True or False." },
      { term: "Boolean", meaning: "One of the two values True and False." },
      { term: "boundary", meaning: "The exact point where the result changes from False to True." },
      { term: "assert", meaning: "Checks an expected result and raises AssertionError when the check is false." },
    ],
    tryIt: [
      "Before changing the starter, write and explain predictions for goal - 1, goal, and goal + 1. Then reveal >= and compare the three printed results with your predictions.",
      "Add all three assertions. Temporarily change >= to >, identify why only the exact-goal assertion fails, then restore >= and rerun.",
      "Validate and launch the task-card Trail. Speak to the Weather Reader below goal, charge the Storm Engine to exactly 3, and speak again. Record both responses and Responses 2 / 2.",
      "Explain which evidence belongs to Python, which values are declarative YAML, and which count exists only in this fresh Trail run.",
    ],
  },
  {
    id: "S11",
    concepts: [
      { term: "Boolean AND", meaning: "and is True only when both Boolean inputs are True." },
      { term: "two Boolean parameters", meaning: "first_on and second_on receive the two key states independently." },
      { term: "truth table", meaning: "Four rows cover every pair: FF → False, FT → False, TF → False, TT → True." },
    ],
    code: `def both_keys(first_on, second_on):
    return first_on and second_on


print(both_keys(False, False))
print(both_keys(False, True))
print(both_keys(True, False))
print(both_keys(True, True))`,
    runCommand: "python lessons/sessions/s11/student/starter.py",
    output: `False
False
False
True`,
    meanings: [
      { term: "def both_keys(first_on, second_on):", meaning: "Defines a function receiving the Sun Key and Moon Key states." },
      { term: "return first_on and second_on", meaning: "Returns True only when both keys are on. Either False input makes the result False." },
      { term: "both_keys(False, False)", meaning: "Neither key is on: False." },
      { term: "both_keys(False, True)", meaning: "Only the second key is on: False." },
      { term: "both_keys(True, False)", meaning: "Only the first key is on: False. This case exposes the starter bug." },
      { term: "both_keys(True, True)", meaning: "Both keys are on: True." },
    ],
    why: [
      "Predict every row before running the starter or opening AI help. Compare observed output with your predictions, repair one return expression, and rerun all four cases.",
      "Programs use AND when all conditions must hold, such as having a ticket and an open entrance. One successful condition alone is insufficient.",
      "Local Python models the rule. Validated YAML lists the two toggle IDs and the Vault Keeper's fallback and success responses. Trail owns actual key states and never imports or executes student Python. Every launch starts fresh.",
      "In Twin Star Vault, M10 · Unlock the Secret (require-all-switches-on) completes only after both response branches display. Turning both keys on alone does not complete the mission.",
    ],
    debugged: {
      broken: "return first_on",
      error: "True, False returns True in the starter, but the both-keys rule requires False.",
      explanation: "The starter ignores second_on. Change only the return expression to combine both inputs with and; do not add an if/else. Recheck all four rows.",
      fixed: "return first_on and second_on",
    },
    keyWords: [
      { term: "Boolean", meaning: "One of two values: True or False." },
      { term: "and", meaning: "Requires both conditions to be True." },
      { term: "parameter", meaning: "A named input to a function." },
      { term: "truth table", meaning: "A complete list of input combinations and their expected results." },
    ],
    tryIt: [
      "Write FF, FT, TF, and TT predictions and explain each before execution. Run the starter, identify the first mismatch, repair it, and compare all four repaired outputs.",
      "Validate and launch the task-card Trail. Hear the Vault Keeper with one or both keys off, then turn both keys on and speak again. Keep evidence of both responses and Responses 2 / 2.",
      "The fallback line is the same when one key or both keys are off. Use the truth table to explain what must change. Personalize response messages while keeping field names, IDs, and the two-toggle rule.",
      "Record your original prediction, actual result, tested revision, and why the check protects the rule. Explain accepted code in your own words.",
    ],
  },
  {
    id: "S12",
    concepts: [
      { term: "Boolean OR", meaning: "or is True when at least one input is True. Both False is the only failing row." },
      { term: "two Boolean parameters", meaning: "river_on and hill_on receive the two beacon states independently." },
      { term: "truth table", meaning: "All four input pairs show where the S12 OR rule agrees with and differs from S11 AND." },
    ],
    code: `def either_signal(river_on, hill_on):
    return river_on or hill_on


print(either_signal(False, False))
print(either_signal(False, True))
print(either_signal(True, False))
print(either_signal(True, True))`,
    runCommand: "python lessons/sessions/s12/student/starter.py",
    output: `False
True
True
True`,
    meanings: [
      { term: "def either_signal(river_on, hill_on):", meaning: "Defines a function with one Boolean parameter per rescue signal." },
      { term: "return river_on or hill_on", meaning: "Returns True if the river signal, the hill signal, or both are on." },
      { term: "either_signal(False, False)", meaning: "Both off returns False, the same as S11 AND." },
      { term: "either_signal(False, True)", meaning: "Hill-only returns True. S11 AND returned False." },
      { term: "either_signal(True, False)", meaning: "River-only returns True. S11 AND returned False." },
      { term: "either_signal(True, True)", meaning: "Both on returns True, the same as S11 AND." },
    ],
    why: [
      "Predict all four outputs and mark each row same or different against S11 before running the starter or opening AI help.",
      "Local Python models the rule. Validated declarative YAML drives the pilot’s responses in Trail. Trail owns the live signal states and never runs student Python.",
      "Storm Rescue Signals is a fresh package. Both signals start off and no state carries over from S11.",
      "M11 · Either Switch Opens It (open-with-either-switch) requires hearing the Rescue Pilot with both-off, river-only, and hill-only. Both-on is optional comparison evidence.",
    ],
    debugged: {
      broken: "return river_on and hill_on",
      error: "Example mismatch from the deliberately copied S11 AND rule. For river-only, OR predicts True and the starter prints False.",
      explanation: "Before editing, choose one one-signal row and record the predicted and observed values. Replace only and with or, rerun all four pairs, and explain why the other one-signal row also changes.",
      fixed: "return river_on or hill_on",
    },
    keyWords: [
      { term: "Boolean", meaning: "One of two values, True or False." },
      { term: "or", meaning: "Accepts at least one True condition." },
      { term: "parameter", meaning: "A named input to a function." },
      { term: "truth table", meaning: "All input combinations and their expected results." },
    ],
    tryIt: [
      "Write all four OR predictions beside the S11 AND results. Run the starter and record one mismatch before repairing the operator.",
      "Validate and launch the task-card Trail. Record the no-signal response with both off, then the safe-route response separately with river-only and hill-only. If time permits, compare both-on.",
      "Record your original prediction, actual result, tested revision, and why the check protects the rule. Explain the change in your own words.",
    ],
  },
];

export const sessionsWithNotes = learnSessions.map((session) => session.id);
