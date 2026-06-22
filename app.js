const STORAGE_KEY = "kiddom-im-k2-centers-materials-v13";

const kindergartenStageEntries = [
  { order: 1, unit: 1, section: "A", lesson: 1, activity: 1, center: "Connecting Cubes", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/18510f77-2433-11ef-9465-06b7c2a50971?curriculum_ids=1065569&mode=slides" },
  { order: 2, unit: 1, section: "A", lesson: 1, activity: 2, center: "Pattern Blocks", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/1851100f-2433-11ef-94ad-06b7c2a50971?curriculum_ids=1065569&mode=slides" },
  { order: 3, unit: 1, section: "A", lesson: 2, activity: 2, center: "Geoblocks", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/1851119a-2433-11ef-9538-06b7c2a50971?curriculum_ids=1065569&mode=slides" },
  { order: 4, unit: 1, section: "A", lesson: 6, activity: 1, center: "Geoblocks", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/185111b7-2433-11ef-954a-06b7c2a50971?curriculum_ids=1065569&mode=slides" },
  { order: 5, unit: 2, section: "B", lesson: 7, activity: 1, center: "Connecting Cubes", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/18511242-2433-11ef-9597-06b7c2a50971?curriculum_ids=1065569&mode=slides" },
  { order: 6, unit: 2, section: "B", lesson: 8, activity: 1, center: "Pattern Blocks", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/1851126e-2433-11ef-95af-06b7c2a50971?curriculum_ids=1065569&mode=slides" },
  { order: 7, unit: 2, section: "D", lesson: 21, activity: 1, center: "Picture Books", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/18511363-2433-11ef-9631-06b7c2a50971?curriculum_ids=1065569&mode=slides" },
  { order: 8, unit: 2, section: "D", lesson: 21, activity: 2, center: "Picture Books", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/185115f3-2433-11ef-978c-06b7c2a50971?curriculum_ids=1065569&mode=slides" },
  { order: 9, unit: 2, section: "D", lesson: 22, activity: 1, center: "Pattern Blocks", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/185118b5-2433-11ef-9910-02133630717d?curriculum_ids=1065569" },
  { order: 10, unit: 1, section: "A", lesson: 3, activity: 1, center: "Connecting Cubes", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/18511a43-2433-11ef-99e5-06b7c2a50971?curriculum_ids=1065569&mode=slides" },
  { order: 11, unit: 1, section: "A", lesson: 4, activity: 1, center: "Math Fingers", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4071b32-2410-11ef-971e-02133630717d?curriculum_ids=1065569" },
  { order: 12, unit: 1, section: "A", lesson: 5, activity: 1, center: "Shake and Spill", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4071bee-2410-11ef-977e-02133630717d?curriculum_ids=1065569" },
  { order: 13, unit: 1, section: "B", lesson: 10, activity: 1, center: "Shake and Spill", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4071d93-2410-11ef-985d-02133630717d?curriculum_ids=1065569" },
  { order: 14, unit: 1, section: "C", lesson: 14, activity: 1, center: "Fewer, Same, More", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4071e36-2410-11ef-98b7-02133630717d?curriculum_ids=1065569" },
  { order: 15, unit: 2, section: "A", lesson: 5, activity: 1, center: "Math Fingers", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4071e51-2410-11ef-98c8-02133630717d?curriculum_ids=1065569" },
  { order: 16, unit: 2, section: "B", lesson: 10, activity: 1, center: "Number Race", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e40721df-2410-11ef-9aa2-02133630717d?curriculum_ids=1065569" },
  { order: 17, unit: 2, section: "C", lesson: 16, activity: 1, center: "Math Stories", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e407231d-2410-11ef-9b48-02133630717d?curriculum_ids=1065569" },
  { order: 18, unit: 2, section: "D", lesson: 21, activity: 3, center: "Bingo", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e40723ea-2410-11ef-9bbb-02133630717d?curriculum_ids=1065569" },
  { order: 19, unit: 3, section: "A", lesson: 7, activity: 1, center: "Fewer, Same, More", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e40724b4-2410-11ef-9c27-02133630717d?curriculum_ids=1065569" },
  { order: 20, unit: 3, section: "B", lesson: 12, activity: 3, center: "Fewer, Same, More", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4072589-2410-11ef-9c9c-02133630717d?curriculum_ids=1065569" },
  { order: 21, unit: 3, section: "B", lesson: 14, activity: 1, center: "Bingo", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e40729c9-2410-11ef-9ebe-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 22, unit: 3, section: "C", lesson: 21, activity: 1, center: "Math Libs", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4072aaa-2410-11ef-9f34-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 23, unit: 3, section: "C", lesson: 21, activity: 2, center: "Fewer, Same, More", stage: 4, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4072f3d-2410-11ef-a189-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 24, unit: 3, section: "D", lesson: 27, activity: 1, center: "Picture Books", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e40736b8-2410-11ef-a431-02133630717d?curriculum_ids=1065569" },
  { order: 25, unit: 3, section: "D", lesson: 27, activity: 2, center: "Which One", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4073a6c-2410-11ef-a56d-02133630717d?curriculum_ids=1065569" },
  { order: 26, unit: 4, section: "A", lesson: 1, activity: 1, center: "Counting Collections", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4073c44-2410-11ef-a66b-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 27, unit: 4, section: "A", lesson: 3, activity: 2, center: "Build Shapes", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4073ec9-2410-11ef-a770-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 28, center: "Build Shapes", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e407414a-2410-11ef-a7ed-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 29, unit: 4, section: "B", lesson: 8, activity: 3, center: "Pattern Blocks", stage: 4, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4074952-2410-11ef-a97e-02133630717d?curriculum_ids=1065569" },
  { order: 30, unit: 4, section: "B", lesson: 10, activity: 2, center: "Pattern Blocks", stage: 5, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4074d04-2410-11ef-aa8f-02133630717d?curriculum_ids=1065569" },
  { order: 31, unit: 4, section: "B", lesson: 12, activity: 1, center: "Match Mine", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4074f31-2410-11ef-ab35-02133630717d?curriculum_ids=1065569" },
  { order: 32, unit: 4, section: "C", lesson: 16, activity: 1, center: "Tower Build", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4075d95-2410-11ef-adba-02133630717d?curriculum_ids=1065569" },
  { order: 33, unit: 4, section: "C", lesson: 18, activity: 1, center: "Roll and Add", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e407603b-2410-11ef-ae50-02133630717d?curriculum_ids=1065569" },
  { order: 34, unit: 4, section: "D", lesson: 22, activity: 1, center: "5-Frames", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e40763f6-2410-11ef-af6d-02133630717d?curriculum_ids=1065569" },
  { order: 35, unit: 5, section: "A", lesson: 2, activity: 3, center: "5-Frames", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e40765ea-2410-11ef-b013-02133630717d?curriculum_ids=1065569" },
  { order: 36, unit: 5, section: "A", lesson: 4, activity: 1, center: "Subtraction Towers", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e40768e9-2410-11ef-b0f0-02133630717d?curriculum_ids=1065569" },
  { order: 37, unit: 5, section: "B", lesson: 6, activity: 3, center: "Math Stories", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4076a73-2410-11ef-b172-02133630717d?curriculum_ids=1065569" },
  { order: 38, unit: 5, section: "B", lesson: 8, activity: 1, center: "Math Fingers", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4076da7-2410-11ef-b27b-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 39, unit: 5, section: "C", lesson: 10, activity: 3, center: "Bingo", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4076e91-2410-11ef-b2ef-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 40, unit: 5, section: "C", lesson: 13, activity: 1, center: "Shake and Spill", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e407741e-2410-11ef-b5da-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 41, unit: 5, section: "C", lesson: 13, activity: 2, center: "Roll and Add", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4077514-2410-11ef-b62d-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 42, unit: 6, section: "A", lesson: 4, activity: 1, center: "Find the Value of Expressions", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4077514-2410-11ef-b62d-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 43, unit: 6, section: "B", lesson: 10, activity: 1, center: "Check It Off", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4077ab1-2410-11ef-b86e-02133630717d?curriculum_ids=1065569" },
  { order: 44, unit: 6, section: "C", lesson: 12, activity: 3, center: "What's Behind My Back", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4077cac-2410-11ef-b94a-02133630717d?curriculum_ids=1065569" },
  { order: 45, unit: 6, section: "C", lesson: 16, activity: 1, center: "Make or Break Apart", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4077fe9-2410-11ef-bae3-02133630717d?curriculum_ids=1065569" },
  { order: 46, unit: 7, section: "A", lesson: 2, activity: 3, center: "Math Stories", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e40781d9-2410-11ef-bbf1-02133630717d?curriculum_ids=1065569" },
  { order: 47, unit: 7, section: "A", lesson: 4, activity: 2, center: "10-Frames", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4078562-2410-11ef-bdbf-02133630717d?curriculum_ids=1065569" },
  { order: 48, unit: 7, section: "A", lesson: 7, activity: 3, center: "Math Fingers", stage: 4, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e40788cf-2410-11ef-bf9d-02133630717d?curriculum_ids=1065569" },
  { order: 49, unit: 7, section: "A", lesson: 8, activity: 1, center: "What's Behind My Back", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e40789b5-2410-11ef-8017-02133630717d?curriculum_ids=1065569" },
  { order: 50, unit: 7, section: "A", lesson: 2, activity: 3, center: "Number Race", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4078d74-2410-11ef-8215-02133630717d?curriculum_ids=1065569" },
  { order: 51, unit: 7, section: "A", lesson: 7, activity: 3, center: "Find the Pair", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4078f84-2410-11ef-8326-02133630717d?curriculum_ids=1065569" },
  { order: 52, unit: 7, section: "A", lesson: 8, activity: 1, center: "Tower Build", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e407906a-2410-11ef-83a6-02133630717d?curriculum_ids=1065569" },
  { order: 53, unit: 7, section: "B", lesson: 11, activity: 3, center: "Grab and Count", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4079221-2410-11ef-848e-02133630717d?curriculum_ids=1065569" },
  { order: 54, unit: 7, section: "B", lesson: 12, activity: 1, center: "Bingo", stage: 4, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4079663-2410-11ef-8630-02133630717d?curriculum_ids=1065569" },
  { order: 55, unit: 7, section: "C", lesson: 17, activity: 1, center: "Make or Break Apart", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e40797fe-2410-11ef-86a0-02133630717d?curriculum_ids=1065569" },
  { order: 56, center: "Find the Pair", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e4079e81-2410-11ef-8945-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 57, center: "Pattern Blocks", stage: 6, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e407a2cd-2410-11ef-8b84-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 58, center: "Pattern Blocks", stage: 7, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e407a3b7-2410-11ef-8c03-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 59, center: "Shake and Spill", stage: 4, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e407a6a0-2410-11ef-8d8f-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 60, center: "Geoblocks", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e407ab36-2410-11ef-9021-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 61, center: "Geoblocks", stage: 4, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e407ac3f-2410-11ef-90b2-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 62, center: "Build Shapes", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e407ace5-2410-11ef-9111-02133630717d?curriculum_ids=1065569&mode=slides" },
  { order: 63, center: "Match Mine", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.GK/node/e407af5e-2410-11ef-9232-02133630717d?curriculum_ids=1065569&mode=slides" },
];

const gradeOneStageEntries = [
  { order: 1, unit: 1, section: "A", lesson: 1, activity: 1, center: "Counting Collections", stage: 1, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/05da7536-2c55-11f0-a3e6-02fe2bddb0a9?curriculum_ids=1065509" },
  { order: 2, unit: 1, section: "A", lesson: 1, activity: 2, center: "Number Race", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/05da7c98-2c55-11f0-a3f6-02fe2bddb0a9?curriculum_ids=1065509" },
  { order: 3, unit: 1, section: "A", lesson: 2, activity: 2, center: "Check It Off", stage: 1, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/05dacf6e-2c55-11f0-a4a6-02fe2bddb0a9?curriculum_ids=1065509" },
  { order: 4, unit: 1, section: "A", lesson: 6, activity: 1, center: "Find the Pair", stage: 2, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/05dba8bc-2c55-11f0-a64d-02fe2bddb0a9?curriculum_ids=1065509&mode=slides" },
  { order: 5, unit: 2, section: "B", lesson: 7, activity: 1, center: "Shake and Spill", stage: 3, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0345f6e9-2411-11ef-8de9-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 6, unit: 2, section: "B", lesson: 8, activity: 1, center: "Shake and Spill", stage: 4, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0345f7e6-2411-11ef-8e59-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 7, unit: 2, section: "D", lesson: 21, activity: 1, center: "Shake and Spill", stage: 3, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03460f05-2411-11ef-95b0-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 8, unit: 2, section: "D", lesson: 21, activity: 2, center: "Shake and Spill", stage: 4, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03460f23-2411-11ef-95c2-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 9, unit: 2, section: "D", lesson: 22, activity: 1, center: "Math Stories", stage: 4, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346100c-2411-11ef-963a-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 10, unit: 1, section: "A", lesson: 3, activity: 1, center: "Five in a Row", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/05daf6ec-2c55-11f0-a501-02fe2bddb0a9?curriculum_ids=1065509&mode=slides" },
  { order: 11, unit: 1, section: "A", lesson: 4, activity: 1, center: "Five in a Row", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/05db2b89-2c55-11f0-a577-02fe2bddb0a9?curriculum_ids=1065509&mode=slides" },
  { order: 12, unit: 1, section: "A", lesson: 5, activity: 1, center: "Check It Off", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/05db63fc-2c55-11f0-a5ee-02fe2bddb0a9?curriculum_ids=1065509&mode=slides" },
  { order: 13, unit: 1, section: "B", lesson: 10, activity: 1, center: "What's Behind My Back", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/05dcfd1c-2c55-11f0-a8df-02fe2bddb0a9?curriculum_ids=1065509" },
  { order: 14, unit: 1, section: "C", lesson: 14, activity: 1, center: "Sort and Display", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/05de6ac4-2c55-11f0-ab74-02fe2bddb0a9?curriculum_ids=1065509&mode=slides" },
  { order: 15, unit: 2, section: "A", lesson: 5, activity: 1, center: "Math Stories", stage: 4, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0345f2d2-2411-11ef-8caf-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 16, unit: 2, section: "B", lesson: 10, activity: 1, center: "Capture Squares", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0345fbae-2411-11ef-8f74-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 17, unit: 2, section: "C", lesson: 16, activity: 1, center: "Capture Squares", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346078b-2411-11ef-92fb-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 18, unit: 2, section: "D", lesson: 21, activity: 3, center: "Number Puzzles", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03460f42-2411-11ef-95d3-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 19, unit: 3, section: "A", lesson: 7, activity: 1, center: "Compare", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03461dfc-2411-11ef-9b78-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 20, unit: 3, section: "B", lesson: 12, activity: 3, center: "Shake and Spill", stage: 5, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03462619-2411-11ef-9f85-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 21, unit: 3, section: "B", lesson: 14, activity: 1, center: "Number Puzzles", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346280d-2411-11ef-a08b-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 22, unit: 3, section: "C", lesson: 21, activity: 1, center: "How Close", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346311d-2411-11ef-a530-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 23, unit: 3, section: "C", lesson: 21, activity: 2, center: "Five in a Row", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03463139-2411-11ef-a53f-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 24, unit: 3, section: "D", lesson: 27, activity: 1, center: "How Close", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03463863-2411-11ef-a8fa-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 25, unit: 3, section: "D", lesson: 27, activity: 2, center: "Compare", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346387d-2411-11ef-a909-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 26, unit: 4, section: "A", lesson: 1, activity: 1, center: "Counting Collections", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03463c3d-2411-11ef-aaf3-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 27, unit: 4, section: "A", lesson: 3, activity: 2, center: "Five in a Row", stage: 4, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03463ed1-2411-11ef-ac52-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 28, center: "Check It Off", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346413d-2411-11ef-ad9f-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 29, unit: 4, section: "B", lesson: 8, activity: 3, center: "Grab and Count", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346463b-2411-11ef-afd4-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 30, unit: 4, section: "B", lesson: 10, activity: 2, center: "Write Numbers", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346484c-2411-11ef-b0ef-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 31, unit: 4, section: "B", lesson: 12, activity: 1, center: "Write Numbers", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03464aca-2411-11ef-b237-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 32, unit: 4, section: "C", lesson: 16, activity: 1, center: "Greatest of Them All", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03465040-2411-11ef-b50d-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 33, unit: 4, section: "C", lesson: 18, activity: 1, center: "Get Your Numbers in Order", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346532b-2411-11ef-b68c-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 34, unit: 4, section: "D", lesson: 22, activity: 1, center: "Mystery Number", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346582b-2411-11ef-b92a-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 35, unit: 5, section: "A", lesson: 2, activity: 3, center: "Five in a Row", stage: 5, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03465ea2-2411-11ef-bc29-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 36, unit: 5, section: "A", lesson: 4, activity: 1, center: "Number Puzzles", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346603b-2411-11ef-bcfc-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 37, unit: 5, section: "B", lesson: 6, activity: 3, center: "Target Numbers", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03466400-2411-11ef-bef6-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 38, unit: 5, section: "B", lesson: 8, activity: 1, center: "Target Numbers", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/034665dd-2411-11ef-bff2-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 39, unit: 5, section: "C", lesson: 10, activity: 3, center: "Number Puzzles", stage: 4, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03466927-2411-11ef-81a8-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 40, unit: 5, section: "C", lesson: 13, activity: 1, center: "Target Numbers", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03466c2d-2411-11ef-8342-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 41, unit: 5, section: "C", lesson: 13, activity: 2, center: "Five in a Row", stage: 6, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03466c5a-2411-11ef-835a-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 42, unit: 6, section: "A", lesson: 4, activity: 1, center: "How Close", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/034672e9-2411-11ef-86c9-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 43, unit: 6, section: "B", lesson: 10, activity: 1, center: "Estimate and Measure", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03467f17-2411-11ef-8a4b-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 44, unit: 6, section: "C", lesson: 12, activity: 3, center: "Write Numbers", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346835e-2411-11ef-8bae-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 45, unit: 6, section: "C", lesson: 16, activity: 1, center: "Counting Collections", stage: 3, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03468a31-2411-11ef-8dc8-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 46, unit: 7, section: "A", lesson: 2, activity: 3, center: "Geoblocks", stage: 3, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03469093-2411-11ef-8fb7-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 47, unit: 7, section: "A", lesson: 4, activity: 2, center: "How Are They the Same", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03469331-2411-11ef-907f-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 48, unit: 7, section: "A", lesson: 7, activity: 3, center: "Picture Books", stage: 3, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03469a2b-2411-11ef-924c-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 49, unit: 7, section: "A", lesson: 8, activity: 1, center: "Match Mine", stage: 2, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03469b58-2411-11ef-92b0-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 50, unit: 7, section: "A", lesson: 2, activity: 3, center: "Geoblocks", stage: 3, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03469093-2411-11ef-8fb7-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 51, unit: 7, section: "A", lesson: 7, activity: 3, center: "Picture Books", stage: 3, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03469a2b-2411-11ef-924c-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 52, unit: 7, section: "A", lesson: 8, activity: 1, center: "Match Mine", stage: 2, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/03469b58-2411-11ef-92b0-06dd2b7bf731?curriculum_ids=1065509" },
  { order: 53, unit: 7, section: "B", lesson: 11, activity: 3, center: "Geoblocks", stage: 4, revisit: true, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346a254-2411-11ef-9538-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 54, unit: 7, section: "B", lesson: 12, activity: 1, center: "Can You Draw It", stage: 1, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346a308-2411-11ef-9596-06dd2b7bf731?curriculum_ids=1065509&mode=slides" },
  { order: 55, unit: 7, section: "C", lesson: 17, activity: 1, center: "Which One", stage: 2, url: "https://app.kiddom.co/curriculum/IM360M.US.G1/node/0346a959-2411-11ef-98df-06dd2b7bf731?curriculum_ids=1065509" },
];

const courses = [
  {
    id: "im-k-centers",
    name: "IM Kindergarten",
    grade: "Kindergarten",
    unit: "All Kindergarten Centers",
    lesson: "Center Materials",
    standards: ["K.CC", "K.OA", "K.G", "K.MD"],
    commonMaterials: commonMaterialsForGrade("im-k-centers"),
    centers: createKindergartenCenters(),
  },
  {
    id: "im-g1-centers",
    name: "IM Grade 1",
    grade: "Grade 1",
    unit: "All Grade 1 Centers",
    lesson: "Center Materials",
    standards: ["1.OA", "1.NBT", "1.MD", "1.G"],
    unitTabs: Array.from({ length: 8 }, (_, index) => ({ id: String(index + 1), label: `Unit ${index + 1}` })),
    commonMaterials: commonMaterialsForGrade("im-g1-centers"),
    centers: createGradeOneCenters(),
  },
  {
    id: "im-g2-centers",
    name: "IM Grade 2",
    grade: "Grade 2",
    unit: "Unit 3: Measuring Length",
    lesson: "Centers: Measure and Compare",
    standards: ["2.MD.A.1", "2.MD.A.4"],
    centers: [
      createCenter({
        id: "how-close",
        title: "How Close?",
        minutes: 12,
        location: "Kiddom > IM Grade 2 > Unit 3 > Centers > How Close",
        description: "Students estimate and measure classroom objects, then compare estimates to actual lengths.",
        studentDirections: [
          "Choose an object card.",
          "Estimate the length.",
          "Measure and record how close your estimate was.",
        ],
        teacherDirections: [
          "Check that students align the ruler at zero.",
          "Ask students to explain why their estimate changed.",
          "Use shorter objects for students who need a quick success.",
        ],
        lessonUses: [
          lessonUse("Lesson 5", "Estimate and measure", "stage-1", "before Lesson 5", "Have rulers, object cards, and recording sheets ready."),
          lessonUse("Lesson 7", "Compare estimates", "stage-2", "before Lesson 7", "Reuse the center with comparison questions."),
          lessonUse("Lesson 10", "Explain measurement choices", "stage-3", "before Lesson 10", "Add written explanations and teacher look-fors."),
        ],
        materials: [
          material("Printable", "How Close recording sheet", "1 per student", "Printables > How Close Recording Sheet", "Center basket A", "builder://im-g2/u3/how-close/recording-sheet"),
          material("Student directions", "Estimate, measure, compare card", "1 laminated copy per pair", "Student Directions > How Close", "Center basket A front pocket", "builder://im-g2/u3/how-close/student-directions"),
          material("Teacher directions", "Measurement look-fors", "Teacher Guide only", "Teacher Guide > Unit 3 > Centers > How Close", "Teacher table binder", "builder://im-g2/u3/how-close/teacher-directions"),
          material("Manipulatives", "Inch and centimeter rulers", "Use the Kiddom material list", "Materials List > Measurement Tools", "Local classroom materials", "builder://im-g2/u3/how-close/materials"),
        ],
        items: ["Rulers", "Object cards", "Recording sheets", "Clipboards"],
        prep: ["Print object cards.", "Put rulers in basket A.", "Choose classroom objects that are easy to access."],
      }),
      createCenter({
        id: "which-unit",
        title: "Which Unit?",
        minutes: 10,
        location: "Kiddom > IM Grade 2 > Unit 3 > Centers > Which Unit",
        description: "Students decide whether inches, centimeters, feet, or meters make sense for different objects.",
        studentDirections: [
          "Read an object card.",
          "Choose the best unit.",
          "Explain why that unit makes sense.",
        ],
        teacherDirections: [
          "Listen for students matching unit size to object size.",
          "Ask students to justify close calls.",
          "Connect choices to available measurement tools.",
        ],
        lessonUses: [
          lessonUse("Lesson 8", "Choose a unit", "stage-1", "before Lesson 8", "Have object cards, sort mats, and reference tools ready."),
          lessonUse("Lesson 9", "Justify unit choices", "stage-2", "before Lesson 9", "Reuse the center with close-call object cards."),
          lessonUse("Lesson 11", "Sort and explain", "stage-3", "before Lesson 11", "Add the explanation prompt and teacher reasoning notes."),
        ],
        materials: [
          material("Printable", "Which Unit object cards", "As listed on the resource", "Printables > Which Unit Cards", "Local print/copy folder", "builder://im-g2/u3/which-unit/cards"),
          material("Student directions", "Unit choice directions", "1 laminated copy per pair", "Student Directions > Which Unit", "Center basket B front pocket", "builder://im-g2/u3/which-unit/student-directions"),
          material("Teacher directions", "Unit reasoning prompts", "Teacher Guide only", "Teacher Guide > Unit 3 > Centers > Which Unit", "Teacher table binder", "builder://im-g2/u3/which-unit/teacher-directions"),
          material("Copies", "Sort mat", "1 per pair", "Printables > Unit Sort Mat", "Center basket B", "builder://im-g2/u3/which-unit/sort-mat"),
        ],
        items: ["Object cards", "Sort mats", "Measurement tools for reference"],
        prep: ["Print cards and sort mats.", "Add one reference tool set.", "Put directions in basket B."],
      }),
      createCenter({
        id: "mystery-measure",
        title: "Mystery Measure",
        minutes: 15,
        location: "Kiddom > IM Grade 2 > Unit 3 > Centers > Mystery Measure",
        description: "Students measure a mystery object, compare lengths, and write a comparison statement.",
        studentDirections: [
          "Choose a mystery object.",
          "Measure it carefully.",
          "Compare it to another object using a number sentence.",
        ],
        teacherDirections: [
          "Watch for gaps or overlaps when students iterate units.",
          "Ask students to name the difference in length.",
          "Collect one comparison statement for the closing discussion.",
        ],
        lessonUses: [
          lessonUse("Lesson 9", "Measure mystery objects", "stage-1", "before Lesson 9", "Have mystery bags and rulers ready."),
          lessonUse("Lesson 11", "Compare lengths", "stage-2", "before Lesson 11", "Reuse the station with comparison partners."),
          lessonUse("Lesson 13", "Write comparison statements", "stage-3", "before Lesson 13", "Add recording sheets and sentence frames."),
        ],
        materials: [
          material("Printable", "Mystery Measure recording sheet", "1 per student", "Printables > Mystery Measure Recording Sheet", "Center basket C", "builder://im-g2/u3/mystery-measure/recording-sheet"),
          material("Student directions", "Mystery Measure directions", "1 copy per table", "Student Directions > Mystery Measure", "Table sign holder", "builder://im-g2/u3/mystery-measure/student-directions"),
          material("Teacher directions", "Comparison question bank", "Teacher Guide only", "Teacher Guide > Unit 3 > Centers > Mystery Measure", "Teacher table binder", "builder://im-g2/u3/mystery-measure/teacher-directions"),
          material("Manipulatives", "Mystery object bags", "Use the Kiddom material list", "Materials List > Mystery Measure Objects", "Local classroom materials", "builder://im-g2/u3/mystery-measure/materials"),
        ],
        items: ["Mystery bags", "Rulers", "Recording sheets", "Pencils"],
        prep: ["Refresh mystery bags.", "Put rulers and sheets in basket C.", "Add comparison sentence frame."],
      }),
    ],
  },
];

const viewProfiles = {
  all: "All center materials and directions",
  teacher: "Teacher directions, prep notes, and materials",
  student: "Student-facing directions and resources",
  print: "Printables, cards, copies, and copy counts",
};

const defaultState = {
  courseId: "im-g1-centers",
  view: "all",
  materialType: "all",
  search: "",
  selectedUnit: "all",
  studentCount: 24,
  copyCounts: {},
  optionalPrints: {},
  printQueue: {},
  completedMaterials: {},
  commonPrintQueue: {},
  selectedStages: {},
};

const state = loadState();
const els = {};
let toastTimer = 0;

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  bindEvents();
  populateCourseOptions();
  populateMaterialTypes();
  applyStateToControls();
  renderAll();
});

function createCenter(center) {
  const next = {
    type: "Center",
    required: true,
    ...center,
  };
  next.stages = center.stages ?? defaultStages(next);
  return next;
}

function material(type, title, copies, kiddomLocation, classroomLocation, builderLink, meta = {}) {
  return {
    type,
    title,
    copies,
    kiddomLocation,
    classroomLocation,
    builderLink,
    ...meta,
  };
}

function commonMaterialsForGrade(courseId) {
  if (courseId === "im-k-centers") {
    return [
      commonPrintableFromKindergartenBom("Number Cards 0-10", "1 reusable set per teacher or center station"),
      commonPrintableFromKindergartenBom("Number Mat 1-10", "1 reusable set per pair/table"),
      commonPrintableFromKindergartenBom("Number Mat 1-5", "1 reusable set per pair/table"),
    ];
  }

  if (courseId === "im-g1-centers") {
    return [
      commonPlaceholderPrintable("Number Cards 0-20", "1 reusable set per teacher or center station"),
      commonPlaceholderPrintable("Number Mat 1-20", "1 reusable set per pair/table"),
      commonPlaceholderPrintable("Ten-frame mats", "1 reusable set per pair/table"),
    ];
  }

  return [];
}

function commonPrintableFromKindergartenBom(title, copies) {
  const source = findKindergartenBomCopySource(title);
  const sourceLabel = source?.pdf
    ? source.page ? `${source.pdf} > p.${source.page}` : source.pdf
    : "Printable file pending";
  return material(
    "Common printable",
    title,
    copies,
    sourceLabel,
    "Grade common printables folder",
    source?.url ?? "",
    {
      appliesToStageId: "all",
      isGradeCommon: true,
      sourceFileLink: source?.url ?? "",
      sourcePdf: source?.pdf ?? "",
      sourcePage: source?.page ?? "",
      sourceStatus: source?.url ? "Source file available" : "Needs printable file",
    },
  );
}

function commonPlaceholderPrintable(title, copies) {
  return material(
    "Common printable",
    title,
    copies,
    "Grade 1 printable source needed",
    "Grade common printables folder",
    "",
    {
      appliesToStageId: "all",
      isGradeCommon: true,
      sourceStatus: "Needs Grade 1 printable source",
    },
  );
}

function findKindergartenBomCopySource(title) {
  const target = normalizePrintableTitle(title);
  const records = Object.values(window.kindergartenBomData ?? {});
  for (const record of records) {
    for (const stage of Object.values(record.stages ?? {})) {
      const match = stage.copy?.find((item) => normalizePrintableTitle(item) === target);
      if (match) return stage.source?.find((item) => item.url) ?? stage.source?.[0] ?? null;
    }
  }
  return null;
}

function normalizePrintableTitle(title) {
  return String(title)
    .toLowerCase()
    .replace(/[–—]/g, "-")
    .replace(/\s*-\s*/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function lessonUse(lesson, title, stageId, readyBy, note, meta = {}) {
  return {
    lesson,
    title,
    stageId,
    readyBy,
    note,
    ...meta,
  };
}

function stagePlacement(entry) {
  const hasUnitLesson = entry.unit && entry.lesson;
  const activityLabel = entry.activity ? `, Activity ${entry.activity}` : "";
  return {
    sourceOrder: entry.order,
    unit: entry.unit ?? "",
    section: entry.section ?? "",
    lessonNumber: entry.lesson ?? "",
    activity: entry.activity ?? "",
    lesson: hasUnitLesson ? `Unit ${entry.unit}, Lesson ${entry.lesson}` : "Location pending",
    readyBy: hasUnitLesson ? `Unit ${entry.unit}, Lesson ${entry.lesson}${activityLabel}` : "location pending",
  };
}

function createKindergartenCenters() {
  const groups = new Map();
  kindergartenStageEntries.forEach((entry) => {
    if (!groups.has(entry.center)) groups.set(entry.center, []);
    groups.get(entry.center).push(entry);
  });

  return [...groups.entries()].map(([title, entries]) => {
    const sortedEntries = [...entries].sort((a, b) => a.stage - b.stage || a.order - b.order);
    const firstEntry = [...entries].sort((a, b) => a.order - b.order)[0];
    const firstStage = sortedEntries[0];
    return createCenter({
      id: slugify(title),
      title,
      minutes: kindergartenCenterMinutes(title, sortedEntries),
      location: `Kiddom > IM K > Centers > ${title}`,
      description: centerDescription(title, sortedEntries.length),
      studentDirections: genericStudentDirections(title, firstStage.stage),
      teacherDirections: genericTeacherDirections(title, firstStage.stage),
      lessonUses: [...entries]
        .sort((a, b) => a.order - b.order)
        .map((entry, index) => {
          const placement = stagePlacement(entry);
          return lessonUse(
            placement.lesson,
            `${entry.center} Stage ${entry.stage}`,
            `stage-${entry.stage}`,
            placement.readyBy,
            `Prep ${entry.center} Stage ${entry.stage} for ${placement.readyBy}.`,
            {
              ...placement,
              usageType: index === 0 ? "Introduced" : "Appears again",
              sourceLink: entry.url,
            },
          );
        }),
      stages: sortedEntries.map((entry, index) => kindergartenStage(entry, title, index)),
      materials: kindergartenBomMaterials(title, firstEntry.url, sortedEntries),
      items: kindergartenBomRecord(title) ? [] : genericItems(title),
      prep: [
        `Open the active ${title} stage link.`,
        "Review printables, student directions, teacher directions, and physical materials.",
        "Place prepared materials in the setup spot that works for the classroom.",
      ],
    });
  }).sort((a, b) => Math.min(...a.stages.map((stage) => stage.order)) - Math.min(...b.stages.map((stage) => stage.order)));
}

function kindergartenStage(entry, title, index) {
  const stageLabel = `Stage ${entry.stage}`;
  const placement = stagePlacement(entry);
  const bomStage = kindergartenBomStage(title, entry.stage);
  const override = kindergartenStageOverride(title, `stage-${entry.stage}`);
  return {
    id: `stage-${entry.stage}`,
    label: stageLabel,
    title: override?.title ?? (bomStage?.title
      ? `${bomStage.title} (${placement.lesson})`
      : index === 0 ? "Introduce the center routine" : `Continue with ${stageLabel}`),
    overview: override?.overview ?? (bomStage?.narratives?.[0] ?? (index === 0
      ? `Introduces ${title} using the center materials.`
      : `Uses the same ${title} routine with the Stage ${entry.stage} materials.`)),
    studentDirections: override?.studentDirections ?? genericStudentDirections(title, entry.stage),
    teacherDirections: override?.teacherDirections ?? genericTeacherDirections(title, entry.stage),
    reference: override?.reference ?? (index === 0 ? "" : `${stageLabel} may reference earlier ${title} directions; keep prior stage directions available.`),
    setup: override?.setup ?? [
      `Open ${title} ${stageLabel}.`,
      "Prepare printables and gather the listed classroom materials.",
      `Prep this stage for ${stagePlacement(entry).readyBy}.`,
    ],
    builderLink: entry.url,
    order: entry.order,
    unit: placement.unit,
    section: placement.section,
    lessonNumber: placement.lessonNumber,
    activity: placement.activity,
  };
}

function kindergartenCenterMinutes(title, entries) {
  const overrideMinutes = entries
    .map((entry) => kindergartenStageOverride(title, `stage-${entry.stage}`)?.minutes)
    .find((minutes) => Number.isFinite(minutes));
  return overrideMinutes ?? estimatedCenterMinutes(title);
}

function kindergartenStageOverride(title, stageId) {
  if (slugify(title) !== "bingo" || stageId !== "stage-1") return null;
  return {
    title: "Images",
    overview: "Students play Bingo by matching quantities shown on image cards to spaces on their gameboards. A student wins when they cover four spaces in a row.",
    reference: "Use the Stage 1 cards and Stages 1-3 gameboards for groups of 4.",
    studentDirections: [
      "Work in a group of 4.",
      "Take turns flipping over one card from the deck.",
      "Look for a picture on your gameboard that shows the same number of things as the card.",
      "Put a counter on that square.",
      "Keep taking turns. The game ends when someone has 4 counters in a row.",
    ],
    teacherDirections: [
      "Gather materials from previous centers: Math Stories Stage 1, Connecting Cubes Stages 1-3, and Number Race Stage 1.",
      "Give each group counters, one set of Bingo Stage 1 cards, and four Bingo Stages 1-3 gameboards.",
      "Launch with groups of 4 and say: Today we are going to learn a new center called Bingo.",
      "Display 3 cards and ask: Which two cards have the same number of things?",
      "Explain that students find groups with the same number of things, flip and display a card, and put a counter on the square if it matches.",
      "Give 30 seconds of independent work time, then model leaving the card face-up in the middle before the next person's turn.",
      "During activity time, students take turns flipping cards and covering matching gameboard spaces. The game ends when someone has 4 counters in a row.",
      "After small-group launch time, invite students to continue playing Bingo or choose another center.",
    ],
    setup: [
      "Print Bingo Stage 1 Cards and cut them into card sets.",
      "Print Bingo Stages 1-3 Gameboards. Prepare four gameboards for each group of 4.",
      "Gather counters for each group.",
      "Gather materials from Math Stories Stage 1, Connecting Cubes Stages 1-3, and Number Race Stage 1.",
      "Plan for 20 minutes total: launch, small-group work time, center choice, and additional center work time.",
    ],
    extraMaterials: [
      material(
        "Manipulatives",
        "Materials from previous centers",
        "Gather as needed",
        "Math Stories Stage 1; Connecting Cubes Stages 1-3; Number Race Stage 1",
        "Teacher-selected center basket or station",
        "",
        {
          appliesToStageId: "stage-1",
          sourceStatus: "Classroom material",
        },
      ),
    ],
    minutes: 20,
  };
}

function createGradeOneCenters() {
  const groups = new Map();
  gradeOneStageEntries.forEach((entry) => {
    if (!groups.has(entry.center)) groups.set(entry.center, []);
    groups.get(entry.center).push(entry);
  });

  return [...groups.entries()].map(([title, entries]) => {
    const sortedEntries = dedupePlacementEntries([...entries].sort((a, b) => a.order - b.order));
    const firstEntry = sortedEntries[0];
    const revisitCount = sortedEntries.filter((entry) => entry.revisit).length;
    return createCenter({
      id: `g1-${slugify(title)}`,
      title,
      minutes: estimatedCenterMinutes(title),
      location: `Kiddom > IM Grade 1 > Centers > ${title}`,
      description: gradeOneCenterDescription(title, sortedEntries.length, revisitCount),
      studentDirections: gradeOneStudentDirections(title, firstEntry),
      teacherDirections: gradeOneTeacherDirections(title, firstEntry),
      lessonUses: sortedEntries.map((entry) => {
        const placement = stagePlacement(entry);
        return lessonUse(
          placement.lesson,
          `${entry.revisit ? "Revisit " : ""}${entry.center} Stage ${entry.stage}`,
          stageEntryId(entry),
          placement.readyBy,
          entry.revisit
            ? `Prep this Grade 1 re-introduction for ${placement.readyBy}; keep earlier Kindergarten directions available.`
            : `Prep ${entry.center} Stage ${entry.stage} for ${placement.readyBy}.`,
          placement,
        );
      }),
      stages: sortedEntries.map((entry, index) => gradeOneStage(entry, title, index)),
      materials: genericMaterials(title, firstEntry.url),
      items: genericItems(title),
      prep: [
        `Open the active ${title} stage link.`,
        "Review printables, student directions, teacher directions, copies, and physical materials.",
        revisitCount ? "For revisit stages, keep the earlier Kindergarten center directions nearby for teacher and student reference." : "Place prepared materials in the setup spot that works for the classroom.",
      ],
    });
  }).sort((a, b) => Math.min(...a.stages.map((stage) => stage.order)) - Math.min(...b.stages.map((stage) => stage.order)));
}

function dedupePlacementEntries(entries) {
  const seen = new Set();
  return entries.filter((entry) => {
    const key = placementDedupeKey(entry);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function placementDedupeKey(entry) {
  const placement = stagePlacement(entry);
  const variant = entry.revisit ? "revisit" : "standard";
  if (placement.unit && placement.lessonNumber) {
    return [
      entry.center,
      entry.stage,
      variant,
      placement.unit,
      placement.section,
      placement.lessonNumber,
      placement.activity,
    ].join("|");
  }
  return [entry.center, entry.stage, variant, normalizedStageUrl(entry.url)].join("|");
}

function normalizedStageUrl(url) {
  try {
    const parsed = new URL(url);
    parsed.searchParams.delete("mode");
    return parsed.toString();
  } catch {
    return url.replace(/[?&]mode=slides\b/, "").replace(/[?&]$/, "");
  }
}

function gradeOneStage(entry, title, index) {
  const stageLabel = `${entry.revisit ? "Revisit Stage" : "Stage"} ${entry.stage}`;
  const placement = stagePlacement(entry);
  return {
    id: stageEntryId(entry),
    label: stageLabel,
    title: entry.revisit
      ? `Revisit ${title} Stage ${entry.stage} (${placement.lesson})`
      : index === 0 ? "Introduce the center routine" : `Continue with Stage ${entry.stage} (${placement.lesson})`,
    overview: entry.revisit
      ? `Re-introduces ${title} Stage ${entry.stage} in Grade 1.`
      : index === 0
        ? `Introduces ${title} using the Grade 1 center materials.`
        : `Uses the same ${title} routine with the Stage ${entry.stage} Grade 1 materials.`,
    studentDirections: gradeOneStudentDirections(title, entry),
    teacherDirections: gradeOneTeacherDirections(title, entry),
    reference: entry.revisit
      ? `${stageLabel} is marked as a Grade 1 revisit; reference the earlier Kindergarten directions, then use the linked Grade 1 resource for the re-introduction.`
      : index === 0 ? "" : `${stageLabel} may reference earlier ${title} directions; keep prior stage directions available.`,
    setup: [
      `Open ${title} ${stageLabel}.`,
      "Prepare printables, student directions, teacher directions, copies, and center materials.",
      entry.revisit ? `Pull the earlier Kindergarten center directions and prep this revisit for ${placement.readyBy}.` : `Prep this stage for ${placement.readyBy}.`,
    ],
    builderLink: entry.url,
    order: entry.order,
    unit: placement.unit,
    section: placement.section,
    lessonNumber: placement.lessonNumber,
    activity: placement.activity,
    revisit: Boolean(entry.revisit),
  };
}

function stageEntryId(entry) {
  return `stage-${entry.stage}-intro-${entry.order}`;
}

function gradeOneStudentDirections(title, entry) {
  return [
    `Open the ${title} Stage ${entry.stage} student directions.`,
    entry.revisit ? `Use the earlier ${title} routine from Kindergarten as needed, then follow the Grade 1 re-introduction.` : entry.stage === 1 ? "Use the student directions for the first center routine." : `Use the earlier ${title} directions as needed, then apply the Stage ${entry.stage} change.`,
    "Students use the prepared center materials for this stage.",
  ];
}

function gradeOneTeacherDirections(title, entry) {
  return [
    `Open the ${title} Stage ${entry.stage} teacher directions.`,
    entry.revisit ? `Preview the earlier Kindergarten directions and name what stays the same before launching the Grade 1 revisit.` : entry.stage === 1 ? "Review the setup and launch notes before introducing the center." : `Reference prior ${title} stage directions before launching Stage ${entry.stage}.`,
    "Confirm printed materials, student-facing directions, teacher-facing directions, and physical items are ready before this stage appears.",
  ];
}

function gradeOneCenterDescription(title, stageCount, revisitCount) {
  const stageText = `${stageCount} linked appearance${stageCount === 1 ? "" : "s"}`;
  const revisitText = revisitCount ? ` Includes ${revisitCount} Grade 1 revisit${revisitCount === 1 ? "" : "s"} of a center first introduced in Kindergarten.` : "";
  return `${title} includes ${stageText} across Grade 1 center placements.${revisitText}`;
}

function kindergartenBomRecord(title) {
  return window.kindergartenBomData?.[slugify(title)] ?? null;
}

function kindergartenBomStage(title, stageNumber) {
  return kindergartenBomRecord(title)?.stages?.[`stage-${stageNumber}`] ?? null;
}

function centerArtifactFor(courseId, centerTitle, stageId, materialTitle) {
  return window.centerArtifactCatalog?.[courseId]?.[slugify(centerTitle)]?.[stageId]?.[materialTitle] ?? null;
}

function kindergartenBomMaterials(title, fallbackLink, entries) {
  const bom = kindergartenBomRecord(title);
  if (!bom) return genericMaterials(title, fallbackLink);

  const rows = [];
  const seen = new Set();
  const orderedStages = [...entries].sort((a, b) => a.stage - b.stage || a.order - b.order);

  orderedStages.forEach((entry) => {
    const stage = kindergartenBomStage(title, entry.stage);
    if (!stage) return;
    const source = stage.source?.find((item) => item.url) ?? stage.source?.[0] ?? {};
    const sourceLocation = bomSourceLabel(stage);
    const note = stage.info?.[0] ?? "";
    const stageId = `stage-${entry.stage}`;
    let printOrder = 0;

    stage.copy?.forEach((itemTitle) => {
      const key = `${stageId}:copy:${itemTitle}`;
      if (seen.has(key)) return;
      seen.add(key);
      const artifact = centerArtifactFor("im-k-centers", title, stageId, itemTitle);
      const printableLink = artifact?.printableUrl || source.url || fallbackLink;
      printOrder += 1;
      rows.push(material(
        materialTypeForBomTitle(itemTitle),
        itemTitle,
        artifact?.copyRule || copyRuleForBomItem(itemTitle, note),
        artifact?.printableLabel || sourceLocation,
        "Local print/copy folder",
        printableLink,
        {
          appliesToStageId: stageId,
          artifactId: artifact?.id ?? "",
          printableUrl: artifact?.printableUrl ?? "",
          printableLabel: artifact?.printableLabel ?? "",
          sourceFileLink: source.url || fallbackLink,
          sourcePdf: artifact?.sourcePdf ?? source.pdf ?? "",
          sourcePage: artifact?.sourcePages ?? source.page ?? "",
          sourceStatus: artifact ? "Stable printable" : "Source file available",
          printPackOrder: printOrder,
          setupNote: note,
        },
      ));
    });

    stage.gather?.forEach((itemTitle) => {
      const key = `${stageId}:gather:${itemTitle}`;
      if (seen.has(key)) return;
      seen.add(key);
      rows.push(material(
        "Manipulatives",
        itemTitle,
        note || "Gather as needed",
        sourceLocation,
        "Teacher-selected center basket or station",
        source.url || fallbackLink,
        {
          appliesToStageId: stageId,
          sourceFileLink: source.url || fallbackLink,
          sourcePdf: source.pdf ?? "",
          sourcePage: source.page ?? "",
          sourceStatus: "Source file available",
          setupNote: note,
        },
      ));
    });

    kindergartenStageOverride(title, stageId)?.extraMaterials?.forEach((item) => {
      const key = `${stageId}:extra:${item.title}`;
      if (seen.has(key)) return;
      seen.add(key);
      rows.push(item);
    });
  });

  return rows.length ? rows : genericMaterials(title, fallbackLink);
}

function materialTypeForBomTitle(title) {
  const text = title.toLowerCase();
  const normalized = normalizePrintableTitle(title);
  if (/number cards?|number mat|five-frame|5-frame|ten-frame|10-frame/.test(normalized)) return "Common printable";
  if (text.includes("teacher direction")) return "Teacher directions";
  if (text.includes("recording sheet")) return "Recording sheet";
  if (text.includes("direction")) return "Student directions";
  if (text.includes("card")) return "Cards";
  if (text.includes("copy")) return "Copies";
  return "Printable";
}

function copyRuleForBomItem(title, note) {
  const text = `${title} ${note}`.toLowerCase();
  if (text.includes("group of 2") || text.includes("per pair") || text.includes("partner")) return "1 per pair";
  if (text.includes("each student") || text.includes("per student")) return "1 per student";
  if (text.includes("group of") || text.includes("per group") || text.includes("table")) return "1 per group/table";
  if (/card|gameboard|mat/.test(text)) return "1 set per pair/table";
  return "Confirm copies from printable";
}

function bomSourceLabel(stage) {
  if (!stage) return "Printable source pending";
  const source = stage.source?.[0] ?? {};
  if (source.pdf && source.page) return `${source.pdf} > p.${source.page}`;
  if (source.pdf) return source.pdf;
  return "Printable source pending";
}

function courseDisplayName(course) {
  return `Kiddom IM® v.360 ${course.grade}`;
}

function genericStudentDirections(title, stage) {
  return [
    `Open the ${title} Stage ${stage} student directions.`,
    stage === 1 ? "Use the student directions for the first center routine." : `Use the earlier ${title} directions as needed, then apply the Stage ${stage} change.`,
    "Students use the prepared center materials for this stage.",
  ];
}

function genericTeacherDirections(title, stage) {
  return [
    `Open the ${title} Stage ${stage} teacher directions.`,
    stage === 1 ? "Review the setup and launch notes before introducing the center." : `Reference prior ${title} stage directions before launching Stage ${stage}.`,
    "Confirm printed materials, student-facing directions, and physical items are ready before this stage appears.",
  ];
}

function genericMaterials(title, link) {
  return [
    material("Printable", `${title} printables and recording sheets`, "1 per student or as listed on the resource", `Center resource > ${title}`, "Local print/copy folder", link),
    material("Student directions", `${title} student directions`, "1 laminated copy per pair or table", `Center resource > ${title}`, "Local center setup spot", link),
    material("Teacher directions", `${title} teacher directions and setup notes`, "Teacher view only", `Center resource > ${title}`, "Teacher planning spot", link),
    material("Manipulatives", `${title} items to gather`, "Use the center material list", `Center resource > ${title}`, "Local classroom materials", link),
  ];
}

function genericItems(title) {
  const lower = title.toLowerCase();
  if (lower.includes("cube") || lower.includes("tower")) return ["Connecting cubes"];
  if (lower.includes("pattern block")) return ["Pattern blocks", "Pattern cards"];
  if (lower.includes("geoblock") || lower.includes("shape")) return ["Geoblocks or shape blocks", "Shape cards"];
  if (lower.includes("frame")) return ["Five-frames or ten-frames", "Counters"];
  if (lower.includes("spill")) return ["Two-color counters", "Cups"];
  if (lower.includes("bingo")) return ["Bingo boards", "Counters", "Number cards"];
  if (lower.includes("roll")) return ["Number cubes", "Counters"];
  if (lower.includes("book")) return ["Picture books"];
  return ["Center materials listed on the stage page"];
}

function estimatedCenterMinutes(title) {
  const lower = title.toLowerCase();
  if (lower.includes("picture book") || lower.includes("counting collection")) return 15;
  if (lower.includes("race") || lower.includes("bingo")) return 10;
  return 12;
}

function centerDescription(title, stageCount) {
  const stageText = `${stageCount} stage${stageCount === 1 ? "" : "s"}`;
  return `${title} includes ${stageText} across Kindergarten center placements.`;
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function defaultStages(center) {
  return [
    {
      id: "stage-1",
      label: "Stage 1",
      title: "Learn the routine",
      overview: "Introduces the center routine and materials.",
      studentDirections: center.studentDirections,
      teacherDirections: center.teacherDirections,
      reference: "",
      setup: ["Use the base center materials.", "Keep teacher prompts visible while students learn the routine."],
    },
    {
      id: "stage-2",
      label: "Stage 2",
      title: "Play with the next challenge",
      overview: "Uses the same game structure with a new number range, object set, or representation.",
      studentDirections: [
        "Use the Stage 1 directions to set up and start the game.",
        "Play the same game with the Stage 2 cards, numbers, or objects.",
        "After each turn, explain what changed from Stage 1.",
      ],
      teacherDirections: [
        "Reference the Stage 1 teacher directions before launching this stage.",
        "Name what stays the same in the routine and what changes in Stage 2.",
        "Listen for students using the Stage 1 language with the new challenge.",
      ],
      reference: "Stage 2 uses the Stage 1 student and teacher directions, then changes the challenge.",
      setup: ["Keep Stage 1 directions available.", "Swap in the Stage 2 cards, numbers, or object set.", "Use the same station location unless noted on the stage page."],
    },
    {
      id: "stage-3",
      label: "Stage 3",
      title: "Record and explain",
      overview: "Uses the earlier game directions and adds recording, comparison, or explanation.",
      studentDirections: [
        "Use the Stage 1 directions to play the game.",
        "Use the Stage 2 challenge materials if they are part of this center.",
        "Record your work and explain your strategy to your partner.",
      ],
      teacherDirections: [
        "Reference Stage 1 for the routine and Stage 2 for the challenge.",
        "Before students begin, show where they will record their thinking.",
        "Collect one recording sheet or student explanation for discussion.",
      ],
      reference: "Stage 3 builds on Stage 1 directions and may reuse Stage 2 challenge materials.",
      setup: ["Keep Stage 1 and Stage 2 directions nearby.", "Add the recording sheet or explanation prompt.", "Place completed work in the teacher review spot."],
    },
  ];
}

function cacheElements() {
  [
    "coverageMini",
    "resetPrototype",
    "copyPrepList",
    "topbarCourseName",
    "topbarSearchLabel",
    "heroCourseName",
    "contextStrip",
    "courseSelect",
    "unitSelect",
    "viewSelect",
    "materialTypeSelect",
    "resourceSearch",
    "studentCountInput",
    "generateTeacherPage",
    "teacherTitle",
    "pageBreadcrumb",
    "pageTitle",
    "pageReadiness",
    "teacherSummary",
    "unitTabs",
    "queueUnitForPrep",
    "lessonMap",
    "copyQueue",
    "commonItems",
    "resourceIndex",
    "centerModal",
    "modalBreadcrumb",
    "modalTitle",
    "modalBody",
    "printCenterOverview",
    "closeCenterModal",
    "toast",
  ].forEach((id) => {
    els[id] = document.getElementById(id);
  });
}

function bindEvents() {
  els.resetPrototype.addEventListener("click", () => {
    Object.assign(state, structuredClone(defaultState));
    persist();
    populateCourseOptions();
    populateMaterialTypes();
    applyStateToControls();
    renderAll();
    showToast("Prototype reset.");
  });

  els.copyPrepList.addEventListener("click", () => {
    copyText(buildPrepListText(), "Prep list copied.");
  });

  els.lessonMap.addEventListener("click", handleLessonClick);
  els.lessonMap.addEventListener("change", handleStageChange);
  els.lessonMap.addEventListener("change", handlePrintQueueChange);
  els.lessonMap.addEventListener("change", handleCopyCountChange);
  els.lessonMap.addEventListener("change", handleOptionalPrintChange);
  els.copyQueue.addEventListener("click", handleCopyQueueClick);
  els.copyQueue.addEventListener("change", handleCopyCountChange);
  els.copyQueue.addEventListener("change", handleOptionalPrintChange);
  els.commonItems.addEventListener("change", handleMaterialNeededChange);
  els.commonItems.addEventListener("change", handleCommonPrintQueueChange);
  els.commonItems.addEventListener("change", handleCopyCountChange);
  els.modalBody.addEventListener("change", handleCopyCountChange);
  els.modalBody.addEventListener("change", handleOptionalPrintChange);
  els.printCenterOverview.addEventListener("click", printCurrentCenterOverview);
  els.closeCenterModal.addEventListener("click", closeCenterOverview);
  els.centerModal.addEventListener("click", (event) => {
    if (event.target === els.centerModal) closeCenterOverview();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !els.centerModal.hidden) closeCenterOverview();
  });

  els.generateTeacherPage.addEventListener("click", () => {
    syncControls();
    persist();
    renderAll();
    showToast("Materials refreshed.");
  });

  els.courseSelect.addEventListener("change", () => {
    state.courseId = els.courseSelect.value;
    state.selectedUnit = "all";
    state.materialType = "all";
    populateUnitOptions();
    populateMaterialTypes();
    applyStateToControls();
    persist();
    renderAll();
  });

  els.unitSelect.addEventListener("change", () => {
    setSelectedUnit(els.unitSelect.value);
  });

  els.unitTabs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-unit-tab]");
    if (!button) return;
    setSelectedUnit(button.dataset.unitTab);
  });

  els.queueUnitForPrep.addEventListener("click", () => {
    const centers = filteredCenters();
    if (!centers.length) {
      showToast("No centers in this unit to queue.");
      return;
    }
    centers.forEach((center) => {
      state.printQueue[printQueueKey(center)] = true;
    });
    persist();
    renderAll();
    showToast(`${centers.length} center${centers.length === 1 ? "" : "s"} queued for prep.`);
  });

  [els.viewSelect, els.materialTypeSelect, els.resourceSearch, els.studentCountInput].forEach((control) => {
    control.addEventListener("input", () => {
      syncControls();
      persist();
      renderAll();
    });
    control.addEventListener("change", () => {
      syncControls();
      persist();
      renderAll();
    });
  });
}

function populateCourseOptions() {
  els.courseSelect.textContent = "";

  courses.forEach((course) => {
    const courseOption = document.createElement("option");
    courseOption.value = course.id;
    courseOption.textContent = `${course.grade}: ${course.name}`;
    els.courseSelect.append(courseOption);
  });

  populateUnitOptions();
}

function populateUnitOptions() {
  els.unitSelect.textContent = "";
  unitOptionsForCourse(currentCourse()).forEach((unit) => {
    const unitOption = document.createElement("option");
    unitOption.value = unit.id;
    unitOption.textContent = unit.label;
    els.unitSelect.append(unitOption);
  });
}

function populateMaterialTypes() {
  const selected = state.materialType;
  const types = ["all", ...new Set([
    ...currentCourse().centers.flatMap((center) => center.materials.map((item) => item.type)),
    ...(currentCourse().commonMaterials ?? []).map((item) => item.type),
  ])];
  els.materialTypeSelect.textContent = "";

  types.forEach((type) => {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = type === "all" ? "All resource types" : type;
    els.materialTypeSelect.append(option);
  });

  state.materialType = types.includes(selected) ? selected : "all";
}

function applyStateToControls() {
  ensureSelectedUnit();
  els.courseSelect.value = state.courseId;
  els.unitSelect.value = state.selectedUnit;
  els.viewSelect.value = state.view;
  els.materialTypeSelect.value = state.materialType;
  els.resourceSearch.value = state.search;
  els.studentCountInput.value = state.studentCount;
}

function syncControls() {
  state.courseId = els.courseSelect.value;
  state.selectedUnit = els.unitSelect.value;
  state.view = els.viewSelect.value;
  state.materialType = els.materialTypeSelect.value;
  state.search = els.resourceSearch.value.trim();
  state.studentCount = clampNumber(Number(els.studentCountInput.value), 1, 40, defaultState.studentCount);
}

function unitOptionsForCourse(course) {
  const explicitTabs = course.unitTabs ?? [];
  const mappedUnits = new Set(course.centers.flatMap((center) => center.stages.map((stage) => String(stage.unit)).filter(Boolean)));
  const hasUnmapped = course.centers.some((center) => center.stages.some((stage) => !stage.unit));
  const unitTabs = explicitTabs.length
    ? explicitTabs
    : [...mappedUnits].sort((a, b) => Number(a) - Number(b)).map((unit) => ({ id: unit, label: `Unit ${unit}` }));
  return [
    { id: "all", label: "All units" },
    ...unitTabs,
    ...(hasUnmapped ? [{ id: "unmapped", label: "Unmapped" }] : []),
  ];
}

function ensureSelectedUnit() {
  const options = unitOptionsForCourse(currentCourse());
  if (!options.some((unit) => unit.id === state.selectedUnit)) state.selectedUnit = "all";
}

function setSelectedUnit(unitId) {
  state.selectedUnit = unitId;
  ensureSelectedUnit();
  els.unitSelect.value = state.selectedUnit;
  persist();
  renderAll();
}

function selectedUnitLabel() {
  return unitOptionsForCourse(currentCourse()).find((unit) => unit.id === state.selectedUnit)?.label ?? "All units";
}

function renderUnitTabs() {
  ensureSelectedUnit();
  const units = unitOptionsForCourse(currentCourse());
  els.unitTabs.textContent = "";
  units.forEach((unit) => {
    const count = centersForUnit(unit.id).length;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `unit-tab ${unit.id === state.selectedUnit ? "is-active" : ""}`;
    button.dataset.unitTab = unit.id;
    button.innerHTML = `<span>${escapeHtml(unit.label)}</span><strong>${count}</strong>`;
    els.unitTabs.append(button);
  });
  const centers = filteredCenters();
  const label = state.selectedUnit === "all" ? "Queue visible centers" : `Queue ${selectedUnitLabel()}`;
  els.queueUnitForPrep.disabled = centers.length === 0;
  els.queueUnitForPrep.innerHTML = `
    <svg aria-hidden="true"><use href="#icon-check"></use></svg>
    ${escapeHtml(label)}
  `;
}

function renderAll() {
  const course = currentCourse();
  ensureSelectedUnit();
  const centers = filteredCenters();
  const gradeCommonMaterials = gradeCommonPrintMaterials().filter((item) => state.materialType === "all" || item.type === state.materialType);
  const materials = [
    ...centers.flatMap((center) => filteredMaterials(center).map((item) => ({ ...item, center }))),
    ...gradeCommonMaterials,
  ];
  const queuedCenters = currentCourse().centers.filter((center) => isCenterInPrintQueue(center));
  const queuedMaterials = printQueueMaterials(queuedCenters);
  const printCopyTotal = queuedMaterials.reduce((sum, item) => sum + getCopyCount(item, item.center), 0);
  const materialCount = commonItemsForCenters(queuedCenters).length;
  const courseLabel = courseDisplayName(course);
  const unitLabel = selectedUnitLabel();

  els.coverageMini.textContent = `${materials.length} resources loaded`;
  els.topbarCourseName.textContent = courseLabel;
  els.topbarSearchLabel.textContent = `Search ${courseLabel}`;
  els.heroCourseName.textContent = courseLabel;
  els.teacherTitle.textContent = `${course.grade} centers`;
  els.pageBreadcrumb.textContent = `${course.name} / ${unitLabel} / ${course.lesson}`;
  els.pageTitle.textContent = `${course.lesson}`;
  els.pageReadiness.textContent = `${course.grade} ready`;
  els.pageReadiness.className = "readiness-pill ready";

  els.contextStrip.textContent = "";
  const stageCount = centers.reduce((sum, center) => sum + getStagesForUnit(center).length, 0);
  [course.grade, unitLabel, viewProfiles[state.view], `${centers.length} centers`, `${stageCount} stages`, `${materials.length} resources`].forEach((label) => {
    els.contextStrip.append(pill(label, "context-pill"));
  });

  renderSummary([
    ["Centers", centers.length],
    ["Queued centers", queuedCenters.length],
    ["Queued copies", printCopyTotal],
    ["Materials needed", materialCount],
  ]);
  renderUnitTabs();
  renderCenters(centers);
  renderCopyQueue(currentCourse().centers);
  renderCommonItems(queuedCenters);
  renderResourceIndex(materials);
}

function renderSummary(items) {
  els.teacherSummary.textContent = "";
  items.forEach(([label, value]) => {
    const tile = document.createElement("div");
    tile.className = "summary-tile";
    tile.innerHTML = `<span>${escapeHtml(label)}</span><strong>${escapeHtml(String(value))}</strong>`;
    els.teacherSummary.append(tile);
  });
}

function renderCenters(centers) {
  els.lessonMap.textContent = "";

  if (!centers.length) {
    els.lessonMap.innerHTML = `<div class="empty-state">No centers match the current filters.</div>`;
    return;
  }

  centers.forEach((center, index) => {
    const activeStage = getActiveStage(center);
    const materials = filteredMaterials(center).filter((item) => materialMatchesStage(item, activeStage));
    const isQueued = isCenterInPrintQueue(center);
    const article = document.createElement("article");
    article.className = "lesson-card is-featured";
    article.innerHTML = `
      <div class="lesson-index">${index + 1}</div>
      <div class="lesson-copy">
        <h4>${escapeHtml(center.title)}</h4>
        <p>${escapeHtml(center.description)}</p>
        <div class="lesson-meta">
          ${tag(`${center.minutes} min`, "green")}
          ${tag(activeStage.label, "violet")}
          ${tag(lessonUseSummary(center), "amber")}
          ${tag(center.location, "blue")}
        </div>
        ${printQueueToggle(center, isQueued)}
        ${stageSelector(center, activeStage)}
        <div class="stage-summary">
          <strong>${escapeHtml(activeStage.title)}</strong>
          <p>${escapeHtml(activeStage.overview)}</p>
          ${activeStage.reference ? `<span>${escapeHtml(activeStage.reference)}</span>` : ""}
          ${activeStage.builderLink ? `<a class="small-link stage-resource-link" href="${escapeHtml(activeStage.builderLink)}" target="_blank" rel="noreferrer">Open Kiddom stage</a>` : ""}
        </div>
        ${lessonUsePanel(center, activeStage)}
        <div class="directions-grid">
          <section>
            <strong>Student directions</strong>
            <ol>${activeStage.studentDirections.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
          </section>
          <section>
            <strong>Teacher directions</strong>
            <ol>${activeStage.teacherDirections.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
          </section>
        </div>
        <div class="material-bundle">
          ${materials.map((item) => materialLine(item, center)).join("")}
        </div>
        <div class="prep-list">
          ${[...center.prep, ...activeStage.setup].map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>
      <div class="lesson-actions">
        <button class="small-link" type="button" data-action="overview" data-center="${escapeHtml(center.id)}" onclick="openCenterOverview('${escapeHtml(center.id)}')">
          <svg aria-hidden="true"><use href="#icon-file-text"></use></svg>
          Overview
        </button>
        <button class="small-link" type="button" data-action="open" data-center="${escapeHtml(center.id)}" data-link="${escapeHtml(activeStage.builderLink || "")}">Open center</button>
      </div>
    `;

    els.lessonMap.append(article);
  });
}

function lessonUseSummary(center) {
  const uses = lessonUsesForCenter(center);
  if (!uses.length) return "Lesson use TBD";
  if (uses.every((use) => Number.isFinite(use.sourceOrder))) {
    const mappedUses = uses.filter((use) => use.unit && use.lessonNumber);
    if (mappedUses.length === uses.length) {
      return uses.length === 1 ? `Appears in ${uses[0].lesson}` : `${uses.length} unit/lesson placements`;
    }
    return uses.length === 1 ? "1 unit/lesson placement" : `${uses.length} unit/lesson placements`;
  }
  return `Appears in ${uses.map((use) => use.lesson.replace("Lesson ", "L")).join(", ")}`;
}

function lessonUsePanel(center, activeStage) {
  const uses = lessonUsesForCenter(center);
  if (!uses.length) return "";
  const activeUses = uses.filter((use) => use.stageId === activeStage.id);
  const readiness = activeUses[0] ?? uses[0];
  return `
    <section class="lesson-use-panel" aria-label="Suggested lesson use for ${escapeHtml(center.title)}">
      <div class="lesson-use-header">
        <div>
          <span class="microcopy">Suggested lesson use</span>
          <strong>${escapeHtml(lessonUseSummary(center))}</strong>
        </div>
        <span class="ready-by-chip">Prep for ${escapeHtml(prepForLabel(readiness))}</span>
      </div>
      <div class="lesson-use-list">
        ${uses.map((use) => lessonUseRow(use, center, activeStage)).join("")}
      </div>
    </section>
  `;
}

function curriculumAppearancePanel(center, activeStage) {
  const uses = center.lessonUses ?? [];
  if (!uses.length) return `<p class="overview-muted">Curriculum locations are still being mapped for this center.</p>`;
  const activeUses = uses.filter((use) => use.stageId === activeStage.id);
  const firstUse = uses.find((use) => use.unit && use.lessonNumber) ?? uses[0];
  return `
    <section class="curriculum-appearance-panel" aria-label="Curriculum appearances for ${escapeHtml(center.title)}">
      <div class="lesson-use-header">
        <div>
          <span class="microcopy">Planning locations</span>
          <strong>${escapeHtml(uses.length === 1 ? "1 mapped location" : `${uses.length} mapped locations`)}</strong>
        </div>
        <span class="ready-by-chip">First prep: ${escapeHtml(prepForLabel(firstUse))}</span>
      </div>
      <div class="appearance-list">
        ${uses.map((use) => curriculumAppearanceRow(use, center, activeStage, activeUses.includes(use))).join("")}
      </div>
    </section>
  `;
}

function curriculumAppearanceRow(use, center, activeStage, isActive) {
  const stage = center.stages.find((item) => item.id === use.stageId);
  const activityText = use.activity ? `, Activity ${use.activity}` : "";
  const sectionText = use.section ? `, Section ${use.section}` : "";
  const source = use.sourceLink || stage?.builderLink || "";
  return `
    <article class="appearance-row ${isActive ? "is-current" : ""}">
      <span>${escapeHtml(use.usageType || "Center appearance")}</span>
      <strong>${escapeHtml(use.lesson)}${escapeHtml(sectionText)}${escapeHtml(activityText)}</strong>
      <small>${escapeHtml(stage ? stage.label : "Stage")} | prep for ${escapeHtml(prepForLabel(use))}</small>
      <p>${escapeHtml(use.note)}</p>
      ${source ? `<a class="small-link" href="${escapeHtml(source)}" target="_blank" rel="noreferrer">Open Kiddom location</a>` : ""}
    </article>
  `;
}

function lessonUseRow(use, center, activeStage) {
  const stage = center.stages.find((item) => item.id === use.stageId);
  const isActive = use.stageId === activeStage.id;
  return `
    <article class="lesson-use-row ${isActive ? "is-current" : ""}">
      <span>${escapeHtml(use.lesson)}</span>
      <strong>${escapeHtml(use.title)}</strong>
      <small>${escapeHtml(stage ? stage.label : "Stage")} | prep for ${escapeHtml(prepForLabel(use))}</small>
      <p>${escapeHtml(use.note)}</p>
    </article>
  `;
}

function prepForLabel(use) {
  return String(use.readyBy || "").replace(/^before\s+/i, "");
}

function stageSelector(center, activeStage) {
  const stages = getStagesForUnit(center);
  return `
    <label class="stage-picker">
      <span>Center stage</span>
      <select data-stage-center="${escapeHtml(center.id)}" onchange="setCenterStage('${escapeHtml(center.id)}', this.value)">
        ${stages.map((stage) => `<option value="${escapeHtml(stage.id)}" ${stage.id === activeStage.id ? "selected" : ""}>${escapeHtml(`${stage.label}: ${stage.title}`)}</option>`).join("")}
      </select>
    </label>
  `;
}

function printQueueToggle(center, isQueued) {
  return `
    <label class="print-queue-toggle ${isQueued ? "is-selected" : ""}">
      <input type="checkbox" data-print-center="${escapeHtml(center.id)}" ${isQueued ? "checked" : ""} />
      <span>
        <strong>${isQueued ? "Queued for prep" : "Queue center for prep"}</strong>
        <small>${escapeHtml(center.title)} printables and materials needed</small>
      </span>
    </label>
  `;
}

function materialLine(item, center) {
  const category = materialCategory(item, center);
  const isQueued = isCenterInPrintQueue(center);
  const categoryText = isOptionalTeacherPrintable(item)
    ? category === "print" ? "Teacher print selected" : "Optional teacher print"
    : category === "print" ? printArtifactLabel(item) : categoryLabel(category);
  const optionalPrintControl = isOptionalTeacherPrintable(item) ? optionalTeacherPrintControl(item, center) : "";
  const copyControl = category === "print" && isQueued ? copyCountControl(item, center) : "";
  const printableLink = category === "print" ? sourceLinkForItem(item) : "";
  return `
    <div class="material-line ${category}">
      <em class="category-pill ${category}">${escapeHtml(categoryText)}</em>
      <strong>${escapeHtml(item.type)}</strong>
      <span>${escapeHtml(item.title)}</span>
      <small>${escapeHtml(item.copies)} | ${escapeHtml(item.classroomLocation)}</small>
      ${optionalPrintControl}
      ${copyControl}
      <small>${escapeHtml(item.kiddomLocation)}</small>
      ${printableLink ? `<a class="small-link" href="${escapeHtml(printableLink)}" target="_blank" rel="noreferrer">Open printable</a>` : ""}
    </div>
  `;
}

function renderCopyQueue(centers) {
  const queuedCenters = centers.filter((center) => isCenterInPrintQueue(center));
  const queue = printQueueMaterials(queuedCenters);
  const queuedCommonItems = queuedGradeCommonPrintMaterials();
  els.copyQueue.textContent = "";

  if (!queuedCenters.length && !queuedCommonItems.length) {
    els.copyQueue.innerHTML = `<div class="empty-state small">Queue centers for prep or add common printables from Materials needed.</div>`;
    return;
  }

  if (!queue.length) {
    els.copyQueue.innerHTML = `
      <div class="queue-summary">
        <strong>${queuedCenters.length} center${queuedCenters.length === 1 ? "" : "s"} queued</strong>
        <button class="small-link" type="button" data-queue-action="clear">Clear queue</button>
      </div>
      <div class="empty-state small">No printable items selected for these centers.</div>
    `;
    return;
  }

  const totalCopies = queue.reduce((sum, item) => sum + getCopyCount(item, item.center), 0);
  const summary = document.createElement("div");
  summary.className = "queue-summary";
  summary.innerHTML = `
    <strong>${queuedCenters.length} center${queuedCenters.length === 1 ? "" : "s"} queued | ${queuedCommonItems.length} common printable${queuedCommonItems.length === 1 ? "" : "s"} | ${totalCopies} copies</strong>
    <span class="queue-actions">
      <button class="small-link" type="button" data-queue-action="print-artifacts">Print artifacts</button>
      <button class="small-link" type="button" data-queue-action="open-sources">Open printables</button>
      <button class="small-link" type="button" data-queue-action="clear">Clear queue</button>
    </span>
  `;
  els.copyQueue.append(summary);

  Object.entries(groupBy(queue, (item) => item.center.id)).forEach(([, centerItems]) => {
    const center = centerItems[0].center;
    const isGradeCommon = center.id === "grade-common";
    const group = document.createElement("section");
    group.className = "queue-group";
    group.innerHTML = `
      <div class="queue-group-header">
        <strong>${escapeHtml(center.title)}</strong>
        <button class="small-link" type="button" data-queue-action="${isGradeCommon ? "clear-common" : "remove-center"}" ${isGradeCommon ? "" : `data-center="${escapeHtml(center.id)}"`}>Remove</button>
      </div>
    `;
    centerItems.forEach((item) => {
      const node = document.createElement("div");
      node.className = "queue-item print";
      node.innerHTML = `
        <em class="category-pill print">${escapeHtml(printArtifactLabel(item))}</em>
        <strong>${escapeHtml(item.title)}</strong>
        <p>${escapeHtml(item.copies)}</p>
        ${isOptionalTeacherPrintable(item) ? optionalTeacherPrintControl(item, item.center) : ""}
        ${copyCountControl(item, item.center)}
        <span>${escapeHtml(sourceLocationForItem(item))}</span>
        ${sourceLinkForItem(item) ? `<a class="small-link" href="${escapeHtml(sourceLinkForItem(item))}" target="_blank" rel="noreferrer">Open printable</a>` : ""}
      `;
      group.append(node);
    });
    els.copyQueue.append(group);
  });
}

function renderCommonItems(centers) {
  const items = commonItemsForCenters(centers);
  const gradePrintables = gradeCommonPrintMaterials();
  els.commonItems.textContent = "";

  if (!centers.length) {
    els.commonItems.innerHTML = `<div class="empty-state small">Queue centers for prep to see a materials checklist and grade common printables.</div>`;
    return;
  }

  if (!items.length && !gradePrintables.length) {
    els.commonItems.innerHTML = `<div class="empty-state small">No gatherable materials listed for queued centers.</div>`;
    return;
  }

  if (gradePrintables.length) {
    const commonNode = document.createElement("div");
    commonNode.className = "queue-item common needed-item-group";
    commonNode.innerHTML = `
      <em class="category-pill print">Grade common printables</em>
      <strong>${escapeHtml(currentCourse().grade)} common items</strong>
      <div class="needed-item-list">
        ${gradePrintables.map((item) => commonPrintableNeededRow(item)).join("")}
      </div>
    `;
    els.commonItems.append(commonNode);
  }

  Object.entries(groupBy(items, (item) => item.centerTitle)).forEach(([centerTitle, centerItems]) => {
    const node = document.createElement("div");
    node.className = "queue-item common needed-item-group";
    node.innerHTML = `
      <em class="category-pill common">Materials needed</em>
      <strong>${escapeHtml(centerTitle)}</strong>
      <div class="needed-item-list">
        ${centerItems.map((item) => materialNeededRow(item)).join("")}
      </div>
    `;
    els.commonItems.append(node);
  });
}

function commonPrintableNeededRow(item) {
  const key = commonPrintKey(item);
  const checked = state.commonPrintQueue[key] ? "checked" : "";
  const queued = Boolean(state.commonPrintQueue[key]);
  return `
    <div class="material-needed-row printable-needed-row">
      <label>
        <input type="checkbox" ${checked} data-common-print-key="${escapeHtml(key)}" />
        <span>
          <strong>${escapeHtml(item.title)}</strong>
          <small>${escapeHtml(item.copies)} | ${escapeHtml(sourceLocationForItem(item))}</small>
        </span>
      </label>
      ${queued ? copyCountControl(item, gradeCommonCenter()) : `<small>Add to print queue</small>`}
      ${sourceLinkForItem(item) ? `<a class="small-link" href="${escapeHtml(sourceLinkForItem(item))}" target="_blank" rel="noreferrer">Open printable</a>` : `<small>${escapeHtml(item.sourceStatus || "Printable file needed")}</small>`}
    </div>
  `;
}

function materialNeededRow(item) {
  const key = materialNeededKey(item);
  const checked = state.completedMaterials[key] ? "checked" : "";
  return `
    <label class="material-needed-row">
      <input type="checkbox" ${checked} data-material-key="${escapeHtml(key)}" />
      <span>
        <strong>${escapeHtml(item.title)}</strong>
        <small>${escapeHtml(item.detail)}${item.note ? ` | ${escapeHtml(item.note)}` : ""}</small>
      </span>
    </label>
  `;
}

function handleStageChange(event) {
  if (!event.target.matches("[data-stage-center]")) return;
  setCenterStage(event.target.dataset.stageCenter, event.target.value);
}

function handlePrintQueueChange(event) {
  if (!event.target.matches("[data-print-center]")) return;
  setCenterPrintQueue(event.target.dataset.printCenter, event.target.checked);
}

function handleCopyQueueClick(event) {
  const button = event.target.closest("[data-queue-action]");
  if (!button) return;

  if (button.dataset.queueAction === "clear") {
    currentCourse().centers.forEach((center) => {
      delete state.printQueue[printQueueKey(center)];
    });
    clearCourseCommonPrintQueue();
    persist();
    renderAll();
    showToast("Prep queue cleared.");
    return;
  }

  if (button.dataset.queueAction === "print-artifacts") {
    printQueuedArtifacts();
    return;
  }

  if (button.dataset.queueAction === "open-sources") {
    openQueuedArtifactSources();
    return;
  }

  if (button.dataset.queueAction === "remove-center") {
    setCenterPrintQueue(button.dataset.center, false);
  }

  if (button.dataset.queueAction === "clear-common") {
    clearCourseCommonPrintQueue();
    persist();
    renderAll();
    showToast("Common printables removed from print queue.");
  }
}

function clearCourseCommonPrintQueue(course = currentCourse()) {
  Object.keys(state.commonPrintQueue).forEach((key) => {
    if (key.startsWith(`${course.id}:grade-common:`)) delete state.commonPrintQueue[key];
  });
}

function setCenterStage(centerId, stageId) {
  const center = currentCourse().centers.find((item) => item.id === centerId);
  if (!center || !center.stages.some((stage) => stage.id === stageId)) return;
  state.selectedStages[stageKey(center)] = stageId;
  persist();
  renderAll();
}

function setCenterPrintQueue(centerId, shouldQueue) {
  const center = currentCourse().centers.find((item) => item.id === centerId);
  if (!center) return;
  const key = printQueueKey(center);
  if (shouldQueue) {
    state.printQueue[key] = true;
  } else {
    delete state.printQueue[key];
  }
  persist();
  renderAll();
  refreshOpenCenterOverview();
  showToast(shouldQueue ? `${center.title} added to prep queue.` : `${center.title} removed from prep queue.`);
}

function copyCountControl(item, center) {
  const key = copyKey(item, center);
  return `
    <label class="copy-count-control">
      <span>Copies</span>
      <input type="number" min="0" max="120" step="1" value="${getCopyCount(item, center)}" data-copy-key="${escapeHtml(key)}" onchange="setCopyCountFromInput(this)" />
    </label>
  `;
}

function optionalTeacherPrintControl(item, center) {
  const key = copyKey(item, center);
  const checked = isOptionalPrintSelected(item, center) ? "checked" : "";
  return `
    <div class="optional-print-control">
      <label class="print-toggle-control">
        <input type="checkbox" ${checked} data-optional-print-key="${escapeHtml(key)}" />
        <span>Print teacher copy</span>
      </label>
    </div>
  `;
}

function handleLessonClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  if (button.dataset.action === "overview") {
    openCenterOverview(button.dataset.center);
    return;
  }
  if (button.dataset.action === "open" && button.dataset.link) {
    window.open(button.dataset.link, "_blank", "noopener");
    showToast("Opening Kiddom stage.");
    return;
  }
  showToast(button.dataset.action === "print" ? "Print pack queued." : "Center link opened in prototype.");
}

function handleCopyCountChange(event) {
  if (!event.target.matches("[data-copy-key]")) return;
  setCopyCountFromInput(event.target);
}

function handleOptionalPrintChange(event) {
  if (!event.target.matches("[data-optional-print-key]")) return;
  setOptionalPrintFromInput(event.target);
}

function handleMaterialNeededChange(event) {
  if (!event.target.matches("[data-material-key]")) return;
  state.completedMaterials[event.target.dataset.materialKey] = event.target.checked;
  persist();
  renderAll();
}

function handleCommonPrintQueueChange(event) {
  if (!event.target.matches("[data-common-print-key]")) return;
  state.commonPrintQueue[event.target.dataset.commonPrintKey] = event.target.checked;
  persist();
  renderAll();
  showToast(event.target.checked ? "Common printable added to print queue." : "Common printable removed from print queue.");
}

function setCopyCountFromInput(input) {
  const nextValue = clampNumber(Number(input.value), 0, 120, 0);
  state.copyCounts[input.dataset.copyKey] = nextValue;
  persist();
  renderAll();
  refreshOpenCenterOverview();
}

function setOptionalPrintFromInput(input) {
  state.optionalPrints[input.dataset.optionalPrintKey] = input.checked;
  persist();
  renderAll();
  refreshOpenCenterOverview();
}

function getCopyCount(item, center) {
  const key = copyKey(item, center);
  const saved = state.copyCounts[key];
  if (Number.isFinite(saved)) return saved;
  return suggestedCopyCount(item);
}

function suggestedCopyCount(item) {
  const text = item.copies.toLowerCase();
  const perGroupOf = text.match(/^(\d+)\s+.*per group of (\d+)/);
  if (perGroupOf) return Number(perGroupOf[1]) * Math.max(1, Math.ceil(state.studentCount / Number(perGroupOf[2])));
  if (text.includes("per student")) return state.studentCount;
  if (text.includes("per pair")) return Math.ceil(state.studentCount / 2);
  if (text.includes("per group")) return Math.max(1, Math.ceil(state.studentCount / 4));
  if (text.includes("per table")) return Math.max(1, Math.ceil(state.studentCount / 4));
  if (text.includes("per station")) return 1;
  if (text.includes("teacher")) return 1;
  const match = text.match(/\d+/);
  return match ? Number(match[0]) : 1;
}

function copyKey(item, center) {
  return `${currentCourse().id}:${center.id}:${item.title}:${item.builderLink || item.sourceFileLink || ""}`;
}

function printQueueKey(center) {
  return `${currentCourse().id}:${center.id}`;
}

function commonPrintKey(item, course = currentCourse()) {
  return `${course.id}:grade-common:${item.title}:${item.builderLink || item.sourceFileLink || ""}`;
}

function materialNeededKey(item) {
  return `${currentCourse().id}:${item.centerId}:${item.detail || "material"}:${item.title}`;
}

function stageKey(center) {
  return `${currentCourse().id}:${center.id}`;
}

function getStagesForUnit(center, unitId = state.selectedUnit) {
  if (unitId === "all") return center.stages;
  if (unitId === "unmapped") return center.stages.filter((stage) => !stage.unit);
  return center.stages.filter((stage) => String(stage.unit) === String(unitId));
}

function materialMatchesUnit(item, center, unitId = state.selectedUnit) {
  if (!item.appliesToStageId || item.appliesToStageId === "all") return true;
  return getStagesForUnit(center, unitId).some((stage) => stage.id === item.appliesToStageId);
}

function materialsForUnit(center, unitId = state.selectedUnit) {
  return center.materials.filter((item) => materialMatchesUnit(item, center, unitId));
}

function materialsForStage(center, stage) {
  return center.materials.filter((item) => materialMatchesStage(item, stage));
}

function materialMatchesStage(item, stage) {
  return !item.appliesToStageId || item.appliesToStageId === "all" || item.appliesToStageId === stage.id;
}

function centersForUnit(unitId = state.selectedUnit) {
  return currentCourse().centers.filter((center) => getStagesForUnit(center, unitId).length > 0);
}

function lessonUsesForCenter(center) {
  const uses = center.lessonUses ?? [];
  if (state.selectedUnit === "all") return uses;
  if (state.selectedUnit === "unmapped") return uses.filter((use) => !use.unit);
  return uses.filter((use) => String(use.unit) === String(state.selectedUnit));
}

function isCenterInPrintQueue(center) {
  return Boolean(state.printQueue[printQueueKey(center)]);
}

function printQueueMaterials(centers) {
  const centerItems = centers.flatMap((center) => materialsForPrepQueue(center)
    .filter((item) => materialCategory(item, center) === "print")
    .map((item) => ({ ...item, center })));
  return dedupePrintQueueItems([...centerItems, ...queuedGradeCommonPrintMaterials()]);
}

function materialsForPrepQueue(center) {
  if (state.selectedUnit === "all") return materialsForStage(center, getActiveStage(center));
  return materialsForUnit(center);
}

function gradeCommonCenter(course = currentCourse()) {
  return {
    id: "grade-common",
    title: `${course.grade} common items`,
  };
}

function gradeCommonPrintMaterials(course = currentCourse()) {
  return (course.commonMaterials ?? [])
    .filter(isCorePrintable)
    .map((item) => ({ ...item, center: gradeCommonCenter(course) }));
}

function queuedGradeCommonPrintMaterials(course = currentCourse()) {
  return gradeCommonPrintMaterials(course).filter((item) => state.commonPrintQueue[commonPrintKey(item, course)]);
}

function dedupePrintQueueItems(items) {
  const seen = new Set();
  return items.filter((item) => {
    const key = item.type === "Common printable"
      ? `common:${normalizePrintableTitle(item.title)}:${sourceLinkForItem(item)}`
      : `${item.center.id}:${item.title}:${sourceLinkForItem(item)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function getActiveStage(center) {
  const availableStages = getStagesForUnit(center);
  const selected = state.selectedStages[stageKey(center)];
  return availableStages.find((stage) => stage.id === selected) ?? availableStages[0] ?? center.stages[0];
}

function openCenterOverview(centerId) {
  const center = currentCourse().centers.find((item) => item.id === centerId);
  if (!center) return;
  const activeStage = getActiveStage(center);
  els.centerModal.dataset.centerId = centerId;
  els.modalBreadcrumb.textContent = `${currentCourse().grade} / ${currentCourse().unit}`;
  els.modalTitle.textContent = `${center.title}: ${activeStage.label}`;
  els.printCenterOverview.innerHTML = `<svg aria-hidden="true"><use href="#icon-printer"></use></svg> Print overview`;
  els.modalBody.innerHTML = centerOverviewHtml(center, activeStage);
  els.centerModal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeCenterOverview() {
  els.centerModal.hidden = true;
  document.body.classList.remove("modal-open", "printing-modal");
  els.centerModal.removeAttribute("data-center-id");
}

function printCurrentCenterOverview() {
  document.body.classList.add("printing-modal");
  window.print();
  setTimeout(() => document.body.classList.remove("printing-modal"), 250);
}

function printQueuedArtifacts() {
  const queuedCenters = currentCourse().centers.filter((center) => isCenterInPrintQueue(center));
  const queue = printQueueMaterials(queuedCenters);
  if (!queue.length) {
    showToast("No printable artifacts are queued.");
    return;
  }

  els.centerModal.removeAttribute("data-center-id");
  els.modalBreadcrumb.textContent = `${currentCourse().grade} / ${selectedUnitLabel()}`;
  els.modalTitle.textContent = "Queued print artifacts";
  els.printCenterOverview.innerHTML = `<svg aria-hidden="true"><use href="#icon-printer"></use></svg> Print batch`;
  els.modalBody.innerHTML = printBatchHtml(queuedCenters, queue);
  els.centerModal.hidden = false;
  document.body.classList.add("modal-open", "printing-modal");
  window.print();
  setTimeout(() => document.body.classList.remove("printing-modal"), 250);
}

function openQueuedArtifactSources() {
  const queuedCenters = currentCourse().centers.filter((center) => isCenterInPrintQueue(center));
  const queue = printQueueMaterials(queuedCenters);
  const sources = [...new Set(queue.map(sourceLinkForItem).filter(Boolean))];
  if (!sources.length) {
    showToast("No printable files found for queued artifacts.");
    return;
  }
  sources.forEach((source) => window.open(source, "_blank", "noopener"));
  showToast(`${sources.length} printable ${sources.length === 1 ? "file" : "files"} opened.`);
}

function printBatchHtml(queuedCenters, queue) {
  const totalCopies = queue.reduce((sum, item) => sum + getCopyCount(item, item.center), 0);
  return `
    <section class="overview-section overview-hero">
      <div>
        <p class="microcopy">Print batch</p>
        <p>${escapeHtml(queuedCenters.length)} center${queuedCenters.length === 1 ? "" : "s"} queued for ${escapeHtml(selectedUnitLabel())}. Open each printable PDF and print the selected number of copies.</p>
      </div>
      <div class="overview-facts">
        ${tag(`${queue.length} artifacts`, "amber")}
        ${tag(`${totalCopies} copies`, "green")}
      </div>
    </section>

    ${Object.entries(groupBy(queue, (item) => item.center.title)).map(([centerTitle, items]) => `
      <section class="overview-section">
        <h4>${escapeHtml(centerTitle)}</h4>
        ${items.map((item, index) => printBatchItemHtml(item, index)).join("")}
      </section>
    `).join("")}
  `;
}

function printBatchItemHtml(item, index) {
  const count = getCopyCount(item, item.center);
  const source = sourceLinkForItem(item);
  return `
    <article class="overview-step print">
      <em class="category-pill print">${escapeHtml(printArtifactLabel(item))}</em>
      <strong>${escapeHtml(item.title)}</strong>
      <ol>
        <li>Open printable: ${source ? `<a href="${escapeHtml(source)}" target="_blank" rel="noreferrer">${escapeHtml(sourceLocationForItem(item))}</a>` : escapeHtml(sourceLocationForItem(item))}.</li>
        <li>Print ${count} ${count === 1 ? "copy" : "copies"}.</li>
        <li>Use copy rule: ${escapeHtml(item.copies)}.</li>
        <li>Place in: ${escapeHtml(item.classroomLocation)}.</li>
      </ol>
    </article>
  `;
}

function refreshOpenCenterOverview() {
  if (els.centerModal.hidden || !els.centerModal.dataset.centerId) return;
  const center = currentCourse().centers.find((item) => item.id === els.centerModal.dataset.centerId);
  if (!center) return;
  els.modalBody.innerHTML = centerOverviewHtml(center, getActiveStage(center));
}

function centerOverviewHtml(center, activeStage) {
  const activeMaterials = materialsForStage(center, activeStage);
  const printItems = activeMaterials.filter((item) => materialCategory(item, center) === "print");
  const commonItems = commonItemsForCenters([center], activeStage);
  const teacherPrintItems = activeMaterials.filter(isOptionalTeacherPrintable);
  return `
    <section class="overview-section overview-hero">
      <div>
        <p class="microcopy">Center purpose</p>
        <p>${escapeHtml(center.description)}</p>
        <p class="stage-modal-note"><strong>${escapeHtml(activeStage.label)}:</strong> ${escapeHtml(activeStage.overview)}</p>
        ${activeStage.reference ? `<p class="stage-modal-reference">${escapeHtml(activeStage.reference)}</p>` : ""}
      </div>
      <div class="overview-facts">
        ${tag(`${center.minutes} min`, "green")}
        ${tag(activeStage.label, "violet")}
        ${tag(lessonUseSummary(center), "blue")}
        ${tag(`${printItems.length} print items`, "amber")}
        ${tag(`${commonItems.length} materials needed`, "blue")}
      </div>
    </section>

    <section class="overview-section">
      <h4>Curriculum appearances</h4>
      ${curriculumAppearancePanel(center, activeStage)}
    </section>

    ${activeStage.builderLink ? `
      <section class="overview-section">
        <h4>Active center stage</h4>
        <p class="overview-muted">${escapeHtml(activeStage.label)} source link:</p>
        <a class="small-link stage-resource-link" href="${escapeHtml(activeStage.builderLink)}" target="_blank" rel="noreferrer">Open ${escapeHtml(center.title)} ${escapeHtml(activeStage.label)}</a>
      </section>
    ` : ""}

    <section class="overview-section">
      <h4>Teacher directions</h4>
      <ol class="overview-list">
        ${activeStage.teacherDirections.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ol>
      ${teacherPrintItems.map((item) => `
        <div class="overview-print-option">
          <strong>${escapeHtml(item.title)}</strong>
          <p class="overview-muted">${escapeHtml(item.kiddomLocation)} | ${escapeHtml(item.classroomLocation)}</p>
          ${optionalTeacherPrintControl(item, center)}
          ${isOptionalPrintSelected(item, center) ? copyCountControl(item, center) : ""}
        </div>
      `).join("")}
    </section>

    <section class="overview-section">
      <h4>Student directions</h4>
      <ol class="overview-list">
        ${activeStage.studentDirections.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ol>
    </section>

    <section class="overview-section">
      <h4>Print selected materials for ${escapeHtml(activeStage.label)}</h4>
      ${printItems.length ? printItems.map((item, index) => printStepHtml(item, center, index)).join("") : `<p class="overview-muted">No print-needed resources for this center.</p>`}
    </section>

    <section class="overview-section">
      <h4>Gather materials needed</h4>
      ${commonItems.length ? commonItems.map((item) => overviewItemHtml(item, "common")).join("") : `<p class="overview-muted">No gatherable items listed.</p>`}
    </section>

    <section class="overview-section">
      <h4>Set up the center</h4>
      <ol class="overview-list">
        ${center.prep.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        ${activeStage.setup.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        <li>Place student directions where students can see them before starting.</li>
        <li>Put printed materials and physical items in the setup spot that works for your classroom.</li>
      </ol>
    </section>
  `;
}

function printStepHtml(item, center, index) {
  const count = getCopyCount(item, center);
  return `
    <article class="overview-step print">
      <em class="category-pill print">${escapeHtml(printArtifactLabel(item))}</em>
      <strong>${escapeHtml(item.title)}</strong>
      <ol>
        <li>Open printable: ${sourceLinkForItem(item) ? `<a href="${escapeHtml(sourceLinkForItem(item))}" target="_blank" rel="noreferrer">${escapeHtml(sourceLocationForItem(item))}</a>` : escapeHtml(sourceLocationForItem(item))}.</li>
        <li>Print or prepare ${count} ${count === 1 ? "copy" : "copies"}.</li>
        <li>Use the format note: ${escapeHtml(item.copies)}.</li>
        <li>Place finished materials in your preferred center setup spot.</li>
      </ol>
    </article>
  `;
}

function overviewItemHtml(item, category) {
  return `
    <article class="overview-step ${category}">
      <em class="category-pill ${category}">${escapeHtml(categoryLabel(category))}</em>
      <strong>${escapeHtml(item.title)}</strong>
      <p>${escapeHtml(item.centerTitle)}${item.detail ? ` | ${escapeHtml(item.detail)}` : ""}</p>
      ${item.location ? `<small>${escapeHtml(item.location)}</small>` : ""}
    </article>
  `;
}

function renderResourceIndex(materials) {
  els.resourceIndex.textContent = "";
  const groups = groupBy(materials, (item) => categoryLabel(materialCategory(item, item.center)));

  Object.entries(groups).forEach(([type, items]) => {
    const section = document.createElement("div");
    section.className = "resource-group";
    section.innerHTML = `
      <strong>${escapeHtml(type)}</strong>
      <p>${items.length} item${items.length === 1 ? "" : "s"}</p>
      <div class="link-list">
        ${items.map((item) => tag(item.center.title, "blue")).join("")}
      </div>
    `;
    els.resourceIndex.append(section);
  });
}

function materialCategory(item, center = item.center) {
  if (isCorePrintable(item)) return "print";
  if (isOptionalTeacherPrintable(item) && center && isOptionalPrintSelected(item, center)) return "print";
  if (item.type === "Manipulatives") return "common";
  return "other";
}

function isCorePrintable(item) {
  return ["Printable", "Cards", "Copies", "Student directions", "Recording sheet", "Common printable"].includes(item.type);
}

function isOptionalTeacherPrintable(item) {
  return item.type === "Teacher directions";
}

function isOptionalPrintSelected(item, center) {
  return Boolean(state.optionalPrints[copyKey(item, center)]);
}

function categoryLabel(category) {
  return {
    print: "Print needed",
    common: "Material needed",
    other: "Resource",
  }[category] ?? "Resource";
}

function printArtifactLabel(item) {
  return {
    "Student directions": "Student directions",
    "Teacher directions": "Teacher directions",
    "Recording sheet": "Recording sheet",
    "Common printable": "Common printable",
    Cards: "Cards",
    Copies: "Copies",
    Printable: "Printable",
  }[item.type] ?? "Print needed";
}

function commonItemsForCenters(centers, stage = null) {
  const items = [];
  centers.forEach((center) => {
    const materials = stage ? materialsForStage(center, stage) : materialsForPrepQueue(center);
    materials.forEach((item) => {
      const category = materialCategory(item, center);
      items.push({
        title: item.title,
        centerId: center.id,
        centerTitle: center.title,
        detail: categoryLabel(category),
        note: category === "print" ? item.copies : item.type,
        location: sourceLocationForItem(item),
      });
    });

    if (stage) return;
    center.items.filter(isGatherableItem).forEach((item) => {
      items.push({
        title: item,
        centerId: center.id,
        centerTitle: center.title,
        detail: "Gather",
        note: "Physical material",
      });
    });
  });
  return dedupeItems(items);
}

function isGatherableItem(item) {
  return !/student directions|teacher directions|recording sheet|recording sheets|printable|printables/i.test(item);
}

function dedupeItems(items) {
  const seen = new Set();
  return items.filter((item) => {
    const key = `${item.title}|${item.centerTitle}|${item.detail}|${item.note}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function filteredCenters() {
  const term = state.search.toLowerCase();
  return currentCourse().centers.filter((center) => {
    const availableStages = getStagesForUnit(center);
    if (!availableStages.length) return false;
    const activeStage = getActiveStage(center);
    const centerText = [
      center.title,
      center.description,
      center.location,
      ...center.studentDirections,
      ...center.teacherDirections,
      ...availableStages.flatMap((stage) => [stage.label, stage.title, stage.overview, stage.reference, ...stage.studentDirections, ...stage.teacherDirections, ...stage.setup]),
      ...lessonUsesForCenter(center).flatMap((use) => [use.lesson, use.title, use.readyBy, use.note]),
      ...center.prep,
      ...center.items,
      ...center.materials.flatMap((item) => [item.type, item.title, item.copies, item.kiddomLocation, item.classroomLocation]),
    ].join(" ").toLowerCase();
    return (!term || centerText.includes(term)) && activeStage;
  }).filter((center) => filteredMaterials(center).length > 0);
}

function filteredMaterials(center) {
  return materialsForUnit(center).filter((item) => {
    if (state.materialType !== "all" && item.type !== state.materialType) return false;
    if (state.view === "teacher" && !["Teacher directions", "Manipulatives"].includes(item.type)) return false;
    if (state.view === "student" && !["Student directions", "Printable", "Cards", "Recording sheet", "Common printable"].includes(item.type)) return false;
    if (state.view === "print" && !["Printable", "Cards", "Copies", "Student directions", "Teacher directions", "Recording sheet", "Common printable"].includes(item.type)) return false;
    return true;
  });
}

function sourceLinkForItem(item) {
  return item.printableUrl || item.builderLink || item.sourceFileLink || "";
}

function sourceLocationForItem(item) {
  if (item.printableLabel) return item.printableLabel;
  if (item.sourcePdf && item.sourcePage) return `${item.sourcePdf} > p.${item.sourcePage}`;
  if (item.sourcePdf) return item.sourcePdf;
  return item.kiddomLocation || "Printable file pending";
}

function buildPrepListText() {
  const course = currentCourse();
  const lines = [`${course.grade} | ${course.unit} | ${course.lesson}`, ""];
  filteredCenters().forEach((center) => {
    const activeStage = getActiveStage(center);
    lines.push(`${center.title} | ${activeStage.label}: ${activeStage.title}`);
    if (activeStage.builderLink) lines.push(`- Active center stage: ${activeStage.builderLink}`);
    (center.lessonUses ?? []).forEach((use) => {
      const stage = center.stages.find((item) => item.id === use.stageId);
      lines.push(`- Suggested in ${use.lesson}: ${use.title} (${stage ? stage.label : "stage"}; prep for ${prepForLabel(use)}). ${use.note}`);
    });
    if (activeStage.reference) lines.push(`- Stage reference: ${activeStage.reference}`);
    center.prep.forEach((task) => lines.push(`- ${task}`));
    activeStage.setup.forEach((task) => lines.push(`- ${task}`));
    filteredMaterials(center).forEach((item) => {
      const count = materialCategory(item, center) === "print" ? `; ${getCopyCount(item, center)} copies selected` : "";
      lines.push(`- ${item.type}: ${item.title} (${item.copies}${count}; ${item.classroomLocation})`);
    });
    lines.push("");
  });
  return lines.join("\n").trim();
}

function currentCourse() {
  return courses.find((course) => course.id === state.courseId) ?? courses[0];
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return normalizeState({ ...structuredClone(defaultState), ...saved });
  } catch {
    return structuredClone(defaultState);
  }
}

function normalizeState(value) {
  const next = { ...structuredClone(defaultState), ...value };
  if (!courses.some((course) => course.id === next.courseId)) next.courseId = defaultState.courseId;
  if (!viewProfiles[next.view]) next.view = defaultState.view;
  if (typeof next.completedMaterials !== "object" || !next.completedMaterials) next.completedMaterials = {};
  if (typeof next.commonPrintQueue !== "object" || !next.commonPrintQueue) next.commonPrintQueue = {};
  if (typeof next.copyCounts !== "object" || !next.copyCounts) next.copyCounts = {};
  if (typeof next.optionalPrints !== "object" || !next.optionalPrints) next.optionalPrints = {};
  if (typeof next.printQueue !== "object" || !next.printQueue) next.printQueue = {};
  if (typeof next.selectedStages !== "object" || !next.selectedStages) next.selectedStages = {};
  next.studentCount = clampNumber(Number(next.studentCount), 1, 40, defaultState.studentCount);
  return next;
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function groupBy(items, getKey) {
  return items.reduce((groups, item) => {
    const key = getKey(item);
    groups[key] ??= [];
    groups[key].push(item);
    return groups;
  }, {});
}

function tag(label, tone = "blue") {
  return `<span class="tag ${tone}">${escapeHtml(label)}</span>`;
}

function pill(label, className) {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = label;
  return span;
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(message);
  } catch {
    showToast("Copy unavailable in this browser.");
  }
}

function showToast(message) {
  clearTimeout(toastTimer);
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  toastTimer = setTimeout(() => els.toast.classList.remove("is-visible"), 2200);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function clampNumber(value, min, max, fallback) {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.round(value)));
}

Object.assign(window, {
  closeCenterOverview,
  openCenterOverview,
  printCurrentCenterOverview,
  setCopyCountFromInput,
  setOptionalPrintFromInput,
  setCenterStage,
});

Object.assign(globalThis, {
  closeCenterOverview,
  openCenterOverview,
  printCurrentCenterOverview,
  setCopyCountFromInput,
  setOptionalPrintFromInput,
  setCenterStage,
});
