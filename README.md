# BookStack Exporter

This is a simple script that uses the BookStack API to export all pages from all books into Markdown files. Books and Chapters are converted to folders with the slug name utilized as the folder name. Shelves are not currently considered.

The script will first attempt to use the existing Markdown for pages it finds, which can be the case if you are using the Markdown editor. If no text is found, it will call the Markdown exporter to convert your docs into Markdown format.

To run this script:

Clone the repository.

```sh 
git clone <repo>
```

Use a terminal to navigate to where the repository has been cloned, and type the following to install the single dependency.

```sh
npm i
```

Create an `.env` file using `.env.example` as a starting point.

```sh
cp .env.example .env
nano .env
```

> [!NOTE]
> You will need to navigate to My Account > Administrator Options > API Tokens in BookStack and generate a Token ID and Token Secret to use the API correctly. Visit `https://yourbookstack.com/api/docs` for information on how authentication works. Make sure all values are filled out before continuing.

Execute the script.

```sh
node app.js
```

If you see no errors, check the `OUTPUT_PATH` folder for the extracted files.