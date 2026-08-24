# BookStack Exporter

This is a simple script that uses the BookStack API to export all pages from all books into Markdown files. Books and Chapters are converted to folders with the slug name utilized as the folder name. Shelves are not currently considered.

The script will first attempt to use the existing Markdown for pages it finds, which can be the case if you are using the Markdown editor. If no text is found, it will call the Markdown exporter to convert your docs into Markdown format.

To run this script, simply create a `.env` file using `.env.example` as a starting point. You will need to navigate to My Account > Administrator Options > API Tokens and generate a Token ID and Token Secret to use the API correctly. Visit `https://yourbookstack.com/api/docs` for information on how authentication works.

Run the script with the `.env` file completely filled out. If you see no errors, check the output folder (or whichever folder specified in your `.env`) for the extracted files.