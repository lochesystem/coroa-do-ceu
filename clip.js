import { encoder } from './offline.js'
import { captureMix } from './audio.js'
const $ = (id) => document.getElementById(id)
const formats = [
  'video/mp4;codecs=avc1.42E01F,mp4a.40.2',
  'video/mp4;codecs=avc1,mp4a.40.2',
  'video/webm;codecs=vp8,opus',
  'video/webm',
  'video/mp4',
]
export function studio(start, restore, pref) {
  const panel = $('studio'),
    video = $('movie'),
    info = $('clipInfo'),
    share = $('shareClip'),
    download = $('downloadClip')
  let job,
    file,
    url,
    third = false,
    tape,
    name
  function clear() {
    video.pause()
    video.removeAttribute('src')
    video.load()
    if (url) URL.revokeObjectURL(url)
    url = file = null
    video.hidden = share.hidden = download.hidden = true
    download.removeAttribute('href')
  }
  function reset() {
    $('editor').hidden = false
    $('recordBar').hidden = true
    panel.classList.remove('busy')
    document.body.classList.remove('rendering')
  }
  function select(external) {
    third = external
    $('pilotView').setAttribute('aria-pressed', String(!external))
    $('chaseView').setAttribute('aria-pressed', String(external))
    $('encode').textContent = 'Gerar vídeo'
    info.textContent =
      'Vídeo em 720p com som do jogo. A geração pode levar mais tempo que o voo. Mantenha a tela aberta.'
  }
  function finish(j, message) {
    if (job !== j) return
    job = null
    if (j.rec?.state === 'recording') j.rec.stop()
    j.stream?.getTracks().forEach((t) => t.stop())
    j.audio?.close()
    j.encoder?.close()
    if (j.started) restore()
    reset()
    if (message) {
      info.textContent = message
      return
    }
    const type = j.encoder?.type || j.rec?.mimeType.split(';')[0] || j.parts[0]?.type.split(';')[0]
    if (!j.parts.length || !type) {
      info.textContent = 'O navegador não gerou vídeo. Tente novamente.'
      return
    }
    const ext = type.includes('mp4') ? 'mp4' : 'webm'
    file = new File(j.parts, name + '-' + (third ? 'externa' : 'cabine') + '.' + ext, { type })
    url = URL.createObjectURL(file)
    download.href = video.src = url
    download.download = file.name
    video.hidden = download.hidden = false
    const can = !!navigator.share && !!navigator.canShare?.({ files: [file] })
    share.hidden = !can
    $('encode').textContent = 'Gerar novamente'
    info.textContent =
      ext.toUpperCase() +
      '  •  ' +
      (file.size / 1048576).toFixed(1) +
      ' MB  •  ' +
      (can
        ? 'Toque em Compartilhar e escolha o WhatsApp.'
        : 'Baixe o vídeo e anexe no WhatsApp. Se necessário, envie como documento.')
  }
  function abort(msg = 'Geração cancelada. Seu voo continua disponível.') {
    if (job) finish(job, msg)
  }
  $('abortClip').onclick = () => abort()
  $('exitClip').onclick = () => {
    clear()
    panel.hidden = true
    tape = null
  }
  $('pilotView').onclick = () => {
    if (third) {
      clear()
      select(false)
    }
  }
  $('chaseView').onclick = () => {
    if (!third) {
      clear()
      select(true)
    }
  }
  share.onclick = async () => {
    try {
      await navigator.share({ files: [file] })
    } catch (e) {
      if (e.name !== 'AbortError')
        info.textContent = 'Compartilhamento indisponível. Use Baixar e anexe o arquivo no WhatsApp.'
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && job) abort('A gravação foi interrompida. Deixe o jogo visível e tente de novo.')
  })
  $('encode').onclick = async () => {
    if (job || !tape) return
    clear()
    const j = (job = { parts: [], last: -Infinity })
    try {
      j.output = document.createElement('canvas')
      j.output.width = 1280
      j.output.height = 720
      j.g = j.output.getContext('2d', { alpha: false })
      $('editor').hidden = true
      $('recordBar').hidden = false
      $('elapsed').textContent = 'PREPARANDO VÍDEO'
      panel.classList.add('busy')
      document.body.classList.add('rendering')
      j.started = true
      const film = start(third)
      j.pending = true
      const enc = await encoder(film, tape, pref, () =>
        finish(j, 'O codificador parou. Tente gerar novamente.'),
      ).catch(() => null)
      if (job !== j) {
        enc?.close()
        return
      }
      j.pending = false
      if (enc) {
        j.encoder = enc
        return
      }
      j.stream = j.output.captureStream(30)
      j.audio = captureMix()
      j.stream.addTrack(j.audio.track)
      for (const mimeType of formats) {
        if (!MediaRecorder.isTypeSupported(mimeType)) continue
        try {
          j.rec = new MediaRecorder(j.stream, {
            mimeType,
            videoBitsPerSecond: 3300000,
            audioBitsPerSecond: 128000,
          })
          break
        } catch {}
      }
      if (!j.rec) throw Error('codec')
      j.rec.ondataavailable = (e) => {
        if (e.data.size) j.parts.push(e.data)
      }
      j.rec.onstop = () => finish(j, j.complete ? null : 'Gravação interrompida. Tente novamente.')
      j.rec.onerror = () => finish(j, 'O navegador não conseguiu codificar o vídeo. Tente outro navegador.')
    } catch (e) {
      finish(
        j,
        'Este navegador não conseguiu gravar o vídeo. Verifique o suporte a MediaRecorder e captura de canvas.',
      )
    }
  }
  return {
    get waiting() {
      return job?.pending || job?.complete || job?.encoder?.busy
    },
    get time() {
      return job?.encoder?.time
    },
    get open() {
      return !panel.hidden
    },
    close() {
      if (job) abort()
      else $('exitClip').click()
    },
    show(run, title, filename) {
      panel.hidden = false
      tape = run
      name = filename
      $('clipTitle').textContent = title
      $('pilotView').textContent = tape.xr ? 'Visão do óculos' : 'Visão do piloto'
      select(false)
    },
    frame(scene, hud, t, duration) {
      const j = job
      if (!j || j.complete) return
      if (t - j.last < 1 / 30 - 0.001 && t < duration) return
      try {
        j.g.drawImage(scene, 0, 0, 1280, 720)
        j.g.drawImage(hud, 0, 0, 1280, 720)
        if (j.encoder) j.encoder.push(j.output)
        else if (j.last === -Infinity) j.rec.start(1000)
        j.last = t
        $('elapsed').textContent = 'GRAVANDO  •  ' + Math.floor(Math.min(1, t / duration) * 100) + '%'
        if (t >= duration) {
          j.complete = true
          if (j.encoder) {
            j.encoder
              .finish()
              .then((bytes) => {
                if (job === j && bytes) {
                  j.parts = [bytes]
                  finish(j)
                }
              })
              .catch(() => finish(j, 'Erro ao finalizar o vídeo.'))
          } else j.rec.stop()
        }
      } catch {
        finish(j, 'Falha ao gerar vídeo. Tente de novo.')
      }
    },
  }
}
