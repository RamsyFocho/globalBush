import { NextRequest, NextResponse } from 'next/server'

const ADMIN_API_URL = process.env.ADMIN_API_URL
const BOOKING_API_KEY = process.env.BOOKING_API_KEY || ''

type RouteContext = {
  params: Promise<{ path: string[] }>
}

function buildTargetUrl(pathSegments: string[], req: NextRequest) {
  const base = ADMIN_API_URL?.replace(/\/$/, '')
  if (!base) {
    throw new Error('ADMIN_API_URL is not configured')
  }

  const url = new URL(`${base}/api/${pathSegments.join('/')}`)
  const search = req.nextUrl.searchParams.toString()
  if (search) {
    url.search = search
  }
  return url.toString()
}

function forwardHeaders(original: Headers) {
  const headers = new Headers()
  original.forEach((value, key) => {
    if (['connection', 'content-length', 'host'].includes(key.toLowerCase())) {
      return
    }
    headers.set(key, value)
  })

  if (BOOKING_API_KEY) {
    headers.set('x-api-key', BOOKING_API_KEY)
  }

  return headers
}

async function getRequestBody(req: NextRequest) {
  if (req.method === 'GET' || req.method === 'HEAD') {
    return undefined
  }

  const contentType = req.headers.get('content-type') || ''

  if (contentType.includes('application/json')) {
    const body = await req.json()
    return JSON.stringify(body)
  }

  if (contentType.includes('application/x-www-form-urlencoded')) {
    return await req.text()
  }

  if (contentType.includes('multipart/form-data')) {
    const formData = await req.formData()
    return formData
  }

  return await req.text()
}

async function proxyRequest(req: NextRequest, context: RouteContext) {
  try {
    const params = await context.params
    const targetUrl = buildTargetUrl(params.path || [], req)
    const headers = forwardHeaders(req.headers)
    const body = await getRequestBody(req)

    console.log("============== ADMIN START PROXY REQUEST =================")
    console.log("✅ TARGET URL: ", targetUrl)
    console.log("✅ METHOD: ", req.method)
    console.log("============== ADMIN END PROXY REQUEST =================")
    
    const response = await fetch(targetUrl, {
      method: req.method,
      headers,
      body,
      cache: 'no-store',
    })

    const responseHeaders = new Headers(response.headers)
    const responseBuffer = await response.arrayBuffer()

    return new NextResponse(responseBuffer, {
      status: response.status,
      headers: responseHeaders,
    })
  } catch (error: any) {
    console.error('Admin proxy error:', error)
    const message =
      error instanceof Error ? error.message : 'Failed to reach admin backend'
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    )
  }
}

export const GET = async (req: NextRequest, context: RouteContext) =>
  proxyRequest(req, context)
export const POST = async (req: NextRequest, context: RouteContext) =>
  proxyRequest(req, context)
export const PUT = async (req: NextRequest, context: RouteContext) =>
  proxyRequest(req, context)
export const PATCH = async (req: NextRequest, context: RouteContext) =>
  proxyRequest(req, context)
export const DELETE = async (req: NextRequest, context: RouteContext) =>
  proxyRequest(req, context)

