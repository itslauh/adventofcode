using System.IO;

List<string> moves = new List<string>();
int currentDialPosition = 50;
int NullCount = 0;

String line;
try
{
    //Pass the file path and file name to the StreamReader constructor
    StreamReader sr = new StreamReader("C:\\Users\\sylva\\source\\repos\\ConsoleApp1\\DialRotations.txt");
    //Read the first line of text
    line = sr.ReadLine();
    //Continue to read until you reach end of file
    while (line != null)
    {
        //write the line to console window
        moves.Add(line);
        //Console.WriteLine(line);
        //Read the next line
        line = sr.ReadLine();
    }
    //close the file
    sr.Close();
    Console.ReadLine();
}
catch (Exception e)
{
    Console.WriteLine("Exception: " + e.Message);
}
//finally
//{
//    Console.WriteLine("Executing finally block.");
//}

foreach (string dialPosition in moves)
{
    string firstReplace = dialPosition.Replace("R", "");
    string SecondReplace = firstReplace.Replace("L", "");
    int dialMove = Int32.Parse(SecondReplace);
    if (dialPosition.Contains("L")) 
    {
        for(int i = 0; i < dialMove; i++) 
        {
            currentDialPosition--;
            if (currentDialPosition < 0) 
            {
                currentDialPosition = 99;
            }
            if (currentDialPosition == 0 && i == dialMove - 1) 
            {
                NullCount++;
            }

        }
    }
    if (dialPosition.Contains("R"))
    {
        for (int i = 0; i < dialMove; i++)
        {
            currentDialPosition++;
            if (currentDialPosition > 99)
            {
                currentDialPosition = 0;
            }
            if (currentDialPosition == 0 && i == dialMove - 1)
            {
                NullCount++;
            }

        }
    }
}
Console.WriteLine("Total count the pointer has landed on 0:" + NullCount);