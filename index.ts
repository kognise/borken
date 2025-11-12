// Bun 1.3.2+b131639cc
// Darwin 25.0.0 arm64 arm

async function writeOurStream() {
    const stream = new ReadableStream({
        start(controller) {
            const chunks = ['A', 'B', 'C', 'D', 'E']
            for (const chunk of chunks) controller.enqueue(chunk)
            controller.close()
        },
    })

    console.log('Writing stream to file')
    // const size = await Bun.write('text.txt', await Bun.readableStreamToArrayBuffer(stream))
    // const size = await Bun.write('text.txt', await stream.arrayBuffer())
    const size = await Bun.write('text.txt', new Response(stream,))
    console.log(`Wrote ${size} bytes`)
}

async function writeWebsite() {
    const res = await fetch('https://example.com/')
    const stream = res.body!

    const [ newStream, _ ] = stream.tee()

    console.log('Writing website to file')
    // const size = await Bun.write('example.txt', await Bun.readableStreamToArrayBuffer(newStream))
    const size = await Bun.write('example.txt', new Response(newStream))
    console.log(`Wrote ${size} bytes`)
}

await writeOurStream()
// await writeWebsite()
