'use strict'

var gElCanvas
var gCtx
var gIsMouseDown = false
var gBrush = {
    color: 'black',
    size: 5,
    shape: 'square'
}
let gStartPos
var gSelectedEmoji = null

function onInit() {
    gElCanvas = document.querySelector('canvas')
    gCtx = gElCanvas.getContext('2d')

    onResize()
}

function onResize() {
    resizeCanvas()

    clearCanvas()
    renderPics()
}

function resizeCanvas() {
    const elContainer = document.querySelector('.canvas-container')
    gElCanvas.width = elContainer.offsetWidth
    gElCanvas.height = elContainer.offsetHeight
}

function clearCanvas() {
    gCtx.fillStyle = '#ede5ff'
    gCtx.fillRect(0, 0, gElCanvas.width, gElCanvas.height)
    gBrush = {
        color: '#000000',
        size: 5,
        shape: 'square'
    }
    document.querySelector('#brush-color').value = gBrush.color
    document.querySelector('#brush-size').value = gBrush.size
    document.querySelector('#brush-shape').value = gBrush.shape
}

function onDown(ev) {
    gIsMouseDown = true
    const pos = getEvPos(ev)
    gStartPos = pos

    if (gSelectedEmoji) {
        drawEmoji(pos)
    } else {
        draw(pos)
    }
}

function onMove(ev) {
    if (!gIsMouseDown) return
    const pos = getEvPos(ev)

    if (gSelectedEmoji) {
        drawEmoji(pos)
    } else {
        draw(pos)
    }
}

function onUp() {
    gIsMouseDown = false
}

function draw(pos) {
    gCtx.fillStyle = gBrush.color
    gCtx.beginPath()
    switch (gBrush.shape) {
        case 'circle':
            gCtx.arc(pos.x, pos.y, gBrush.size, 0, 2 * Math.PI)
            break
        case 'square':
            gCtx.rect(pos.x - gBrush.size / 2, pos.y - gBrush.size / 2, gBrush.size, gBrush.size)
            break
        case 'triangle':
            gCtx.moveTo(pos.x, pos.y - gBrush.size)
            gCtx.lineTo(pos.x - gBrush.size / 1.5, pos.y + gBrush.size / 1.5)
            gCtx.lineTo(pos.x + gBrush.size / 1.5, pos.y + gBrush.size / 1.5)
            gCtx.closePath()
            break
    }
    gCtx.fill()
}

function onBrushColorChange(event) {
    onSetBrushColor(event.target.value)
    unselectEmoji()
}
function onSetBrushColor(color) {
    gBrush.color = color
}

function onBrushSizeChange(event) {
    onSetBrushSize(event.target.value)
    unselectEmoji()
}
function onSetBrushSize(size) {
    gBrush.size = size
}

function onBrushShapeChange(event) {
    onSetBrushShape(event.target.value)
    unselectEmoji()
}
function onSetBrushShape(shape) {
    gBrush.shape = shape
}

function onEmojiSelect(event, emoji) {
    const elClickedBtn = event.target
    if (gSelectedEmoji === emoji) {
        unselectEmoji()
        return
    }

    const elEmojiBtns = document.querySelectorAll('.emoji-btn')
    elEmojiBtns.forEach(btn => btn.classList.remove('selected'))

    gSelectedEmoji = emoji
    elClickedBtn.classList.add('selected')
}

function unselectEmoji() {
    gSelectedEmoji = null
    const elEmojiBtns = document.querySelectorAll('.emoji-btn')
    elEmojiBtns.forEach(btn => btn.classList.remove('selected'))
}

function drawEmoji(pos) {
    gCtx.font = '40px Arial'
    gCtx.textAlign = 'center'
    gCtx.textBaseline = 'middle'
    gCtx.fillText(gSelectedEmoji, pos.x, pos.y)
}

function getEvPos(ev) {
    const TOUCH_EVS = ['touchstart', 'touchmove', 'touchend']

    let pos = {
        x: ev.offsetX,
        y: ev.offsetY,
    }

    if (TOUCH_EVS.includes(ev.type)) {
        // Prevent triggering the mouse ev
        ev.preventDefault()
        // Gets the first touch point
        ev = ev.changedTouches[0]
        // Calc the right pos according to the touch screen
        pos = {
            x: ev.pageX - ev.target.offsetLeft - ev.target.clientLeft,
            y: ev.pageY - ev.target.offsetTop - ev.target.clientTop,
        }
    }
    return pos
}

//Gallery functions

function renderPics() {
    const pics = getPicsForDisplay()
    console.log(pics);
    const elGallery = document.querySelector('.gallery-images')
    elGallery.innerHTML = pics.map(pic => ` <section class="card-img">
                <button onclick="onRemovePic('${pic.id}')">X</button>
                <img onclick="onSelectPic('${pic.id}')" src="${pic.url}" alt="Saved Image" />
            </section>`).join('')
}

function onRemovePic(picId) {
    removePic(picId)
    renderPics()
}

function onSaveImgToGallery() {
    const picDataUrl = gElCanvas.toDataURL('image/jpeg')
    console.log(picDataUrl);

    addPic(picDataUrl)
    renderPics()
}

function onSelectPic(picId) {
    const picDataUrl = getPicById(picId).url
    const img = new Image()
    console.log(img);

    img.src = picDataUrl
    img.onload = () => {
        gCtx.drawImage(img, 0, 0, gElCanvas.width, gElCanvas.height)
    }
}