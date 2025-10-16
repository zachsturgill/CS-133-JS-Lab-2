const ANSWER_1 = "portland";
const ANSWER_2 = "mitochondria";
const ANSWER_3 = 26;
const ANSWER_4 = 64;
const ANSWER_5 = true;
const ANSWER_6 = false;
const ANSWER_7 = "&&";
const ANSWER_8 = "||";
/*
Written by Zach Sturgill, 10/15/2025
*/
function checkSentence(userAnswer, correctAnswer)
{
    let result = null;
    typeof correctAnswer !== 'string' ? correctAnswer = String(correctAnswer) : null;
    userAnswer = userAnswer.toLowerCase();
    
    if (userAnswer === correctAnswer)
    {
        result = "Good job! Your answer is right ✓";
    }
    else
    {
        result = "Try again! Your answer is wrong ✕";
    }
    return result;
}