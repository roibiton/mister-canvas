'use strict'

const STORAGE_KEY = 'picDB'

var gPics= loadFromStorage(STORAGE_KEY) || []

function getPicsForDisplay() {
    return gPics
}

function removePic(picId) {
    const picIdx = gPics.findIndex(pic => pic.id === picId)
    gPics.splice(picIdx, 1)
    savePicsToStorage()
}

function addPic(picDataUrl) {
    const pic = _createPic(picDataUrl)
    gPics.push(pic)
    savePicsToStorage()
}

function getPicById(picId) {
    const pic = gPics.find(pic => pic.id === picId)
    return pic
}

function _createPic(picDataUrl) {
    const pic = {
        id: _makeId(),
        url: picDataUrl
    }
    return pic
}

function savePicsToStorage() {
    saveToStorage(STORAGE_KEY, gPics)
}

function _makeId(length = 5) {
    var txt = ''
    var possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    for (var i = 0; i < length; i++) {
        txt += possible.charAt(Math.floor(Math.random() * possible.length))
    }
    return txt
}