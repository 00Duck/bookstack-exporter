import fs from 'fs'
import path from 'path'
import dotenv from 'dotenv'
dotenv.config({ quiet: true })

const books = await getBooks();

for (const book of books) {
    const detail = await getBookDetails(book.id);
    if (!detail) {
        console.error(`Issue with getBookDetails and book id ${book.id}`);
        break;
    }
    let bookPath = path.join(process.env.OUTPUT_PATH, detail.slug)
    fs.mkdirSync(bookPath, { recursive: true })
    handleContents(detail, bookPath);
}

async function handlePage(pageId, folderPath) {
    const page = await getPageDetails(pageId);
    if (!page) {
        console.error(`Issue getPageDetails and page id ${pageId}`);
        return;
    }
    const content = page.markdown && page.markdown != '' ? page.markdown :
        await call(`${process.env.BASE_URL}/api/pages/${pageId}/export/markdown`)
    try {
        fs.writeFileSync(path.join(folderPath, page.slug + '.md'), content);
    } catch (e) {
        console.error(e);
    }
}

async function handleContents(detail, bookPath) {
    for (const content of detail.contents) {
        switch (content.type) {
            case 'chapter':
                let chapterPath = path.join(bookPath, content.slug)
                fs.mkdirSync(chapterPath, { recursive: true })
                for (const page of content.pages) {
                    if (page.template) {
                        continue;
                    }
                    await handlePage(page.id, chapterPath);
                }
                break;
            case 'page':
                if (!content.template) {
                    await handlePage(content.id, bookPath);
                }
                break;
            default:
                continue;
        }
    }
}

async function getPageDetails(pageId) {
    const page = await call(`${process.env.BASE_URL}/api/pages/${pageId}`)
    if (page) {
        return page;
    }
    return null;
}

async function getBooks() {
    const books = await call(`${process.env.BASE_URL}/api/books`)
    if (books) {
        return books.data.map(book => { return { id: book.id, name: book.slug }; })
    }
    return null;
}

async function getBookDetails(bookId) {
    const items = await call(`${process.env.BASE_URL}/api/books/${bookId}`)
    if (items) {
        return items;
    }
    return null;
}

async function call(url, methodType = 'GET', body) {
    try {
        if (!url || url == '') {
            throw new Error('Missing URL');
        }
        const payload = {
            method: methodType,
            headers: {
                'Authorization': `Token ${process.env.TOKEN_ID}:${process.env.TOKEN_SECRET}`
            }
        }
        if (body) {
            payload.body = JSON.stringify(body);
        }

        const resp = await fetch(url, payload)
        if (!resp.ok) {
            throw new Error(`Response status: ${resp.status}`);
        }
        // Handle export API's file return
        const contentType = resp.headers.get('content-type');
        if (contentType == 'application/octet-stream') {
            const respBlob = await resp.blob();
            return await respBlob.text();
        }

        return await resp.json();
    } catch (e) {
        console.error(e.message);
        return 0;
    }
}