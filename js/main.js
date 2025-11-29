<script type="module" async data-framer-bundle="main">
    import*as Framer from "framer";
    import*as React from "react";
    import {createPortal} from "react-dom";
    import*as ReactDOM from "react-dom/client";
    import Main from "https://framerusercontent.com/modules/e4pVttpNvOtbPH81jFnI/Cmwk8fnPsxZip3GXm6hj/d_uHRxjHw.js";

    const routes = {
        augiA20Il: {
            elements: {
                Aa2FRDhar: "project-3",
                ipBsBnvZr: "featured-project-1",
                kEmlb9aLa: "featured-project-3",
                nxWENchwD: "project-1",
                pygupB0pf: "contact",
                q1iYpJuA5: "featured-project-2",
                Rd4N98ip7: "service",
                TXuvFJlxM: "project-2",
                uO7X4uyFD: "project",
                wdZDumqQr: "hero",
                Y32c4RXpa: "blog",
                z940ZBfKS: "about",
                ZSGta1iBW: "featured-project-4"
            },
            page: Framer.lazy( () => import("https://framerusercontent.com/modules/vARQVw6PAO6wtZps9POR/MHU9ySI9wHHhmv1QHXhr/augiA20Il.js")),
            path: "/"
        },
        o1ZMLh8zw: {
            elements: {
                CK2m24XLr: "service",
                GWkmEURv4: "about",
                hFDd0E5_9: "tech-stack",
                QcV4RDVh7: "experience",
                VYkM1TJPS: "process",
                Y7aWERawl: "contact"
            },
            page: Framer.lazy( () => import("https://framerusercontent.com/modules/zss0mGiZe2bvXVSHQD5q/lqShD7svQHDrT34xywLz/o1ZMLh8zw.js")),
            path: "/about"
        },
        lueURcYDk: {
            elements: {
                ASp2UyvDl: "blog"
            },
            page: Framer.lazy( () => import("https://framerusercontent.com/modules/vsTwdU3L9COG1RdFdfxX/Kxs5jVfItw19hGCUoTRA/lueURcYDk.js")),
            path: "/blogs"
        },
        dZoiRDoY3: {
            elements: {
                FZeXSkr6y: "featured-project-4",
                guXryEOZu: "featured-project-1",
                nTHHEk5gD: "featured-project-2",
                OYAWPcky5: "project-1",
                Ttzi8G0Ja: "project-4",
                TYRweC7ro: "project-2",
                wKhPU1J7p: "project",
                x1s23MOZT: "project-3",
                zDqvDICyl: "featured-project-3"
            },
            page: Framer.lazy( () => import("https://framerusercontent.com/modules/f3ULu4EqnRWrXACN6Z6p/iOSgZrptzdqlRZ58JDpX/dZoiRDoY3.js")),
            path: "/projects"
        },
        qcDDX8i1m: {
            elements: {
                m5Wy_vbq5: "hero"
            },
            page: Framer.lazy( () => import("https://framerusercontent.com/modules/7sxDKQ7ODhAgID0despj/5baiaYPhDg0MEBRS98Ku/qcDDX8i1m.js")),
            path: "/404"
        },
        XUv0H5ZdT: {
            collectionId: "l9KTJXLB2",
            elements: {
                Jz2JpU0j2: "blog"
            },
            page: Framer.lazy( () => import("https://framerusercontent.com/modules/1tfX9EEf9sn9KS1Ez4di/AL1JKNcSYmzYJdVP6FBa/XUv0H5ZdT.js")),
            path: "/blogs/:SG0PXpmii"
        },
        fOQOmLscg: {
            collectionId: "vW1JQClGO",
            elements: {
                hJaoMbn0r: "process"
            },
            page: Framer.lazy( () => import("https://framerusercontent.com/modules/yDBO3epiCttU1ULTLhe9/L109Tgycrbp01DlGLlCZ/fOQOmLscg.js")),
            path: "/projects/:FCspUx7gv"
        }
    }

    const locales = [{
        code: "en",
        id: "default",
        name: "English",
        slug: "",
        textDirection: "ltr"
    }]
    const collectionUtils = {
        l9KTJXLB2: async () => (await import("https://framerusercontent.com/modules/eBye7FxTPfJceGWjf0XC/Lu1leGhAo3q0RlE7zNJz/l9KTJXLB2.js"))?.["utils"],
        vW1JQClGO: async () => (await import("https://framerusercontent.com/modules/t4yJaS1bUgX40TLQiTcL/xD6BLRhRAp8mARMZsJ3y/vW1JQClGO.js"))?.["utils"]
    }
    const framerSiteId = "9045df73bbf78ae9ec9a9d75cf63acfaa9cabdb4b795161e7aced8669b65b7d7"
    function Template({webPageId, children, style, ...rest}) {
        const templateProps = {}
        const props = templateProps[webPageId] ?? {}
        switch (webPageId) {
        case "augiA20Il":
        case "o1ZMLh8zw":
        case "lueURcYDk":
        case "dZoiRDoY3":
        case "qcDDX8i1m":
        case "XUv0H5ZdT":
        case "fOQOmLscg":
            return React.createElement(Main, {
                ...props,
                key: "Main",
                style
            }, children(true));
        default:
            {
                return children(false)
            }
        }
    }
    export function getLayoutTemplateBreakpoints(routeId) {
        switch (routeId) {
        case "augiA20Il":
        case "o1ZMLh8zw":
        case "lueURcYDk":
        case "dZoiRDoY3":
        case "qcDDX8i1m":
        case "XUv0H5ZdT":
        case "fOQOmLscg":
            return [{
                hash: "egmbj8",
                mediaQuery: "(min-width: 1200px)"
            }, {
                hash: "160pjv0",
                mediaQuery: "(min-width: 810px) and (max-width: 1199.98px)"
            }, {
                hash: "1gmdhm4",
                mediaQuery: "(max-width: 809.98px)"
            }]
        default:
            {
                return undefined
            }
        }
    }

    export async function getPageRoot({routeId, pathVariables, localeId}) {
        const rootPreload = routes[routeId].page.preload()

        const content = React.createElement(Framer.PageRoot, {
            isWebsite: true,
            routeId,
            pathVariables,
            routes,
            collectionUtils,
            framerSiteId,
            notFoundPage: Framer.lazy( () => import("https://framerusercontent.com/modules/7sxDKQ7ODhAgID0despj/5baiaYPhDg0MEBRS98Ku/qcDDX8i1m.js")),
            isReducedMotion: undefined,
            localeId,
            locales,
            preserveQueryParams: undefined,
            siteCanonicalURL: undefined,
            EditorBar: undefined,
            adaptLayoutToTextDirection: false,
            LayoutTemplate: Template,
            loadSnippetsModule: undefined,
        })

        const contentWithFeaturesContext = React.createElement(Framer.LibraryFeaturesProvider, {
            children: content,
            value: {
                advancedSpamProtection: true,
                customCodeSiteSettings: false,
                editorBarDisableFrameAncestorsSecurity: false,
                motionDivToDiv: false,
                onPageLocalizationSupport: false,
                onPageMoveTool: false,
                synchronousNavigationOnDesktop: false,
                yieldOnTap: false
            }
        })

        const contentWithGracefullyDegradingErrorBoundary = React.createElement(Framer.GracefullyDegradingErrorBoundary, {
            children: contentWithFeaturesContext
        })

        const page = React.createElement(Framer.PageEffectsProvider, {
            children: contentWithGracefullyDegradingErrorBoundary,
            value: {
                global: {
                    enter: {
                        opacity: 0,
                        rotate: 0,
                        rotate3d: false,
                        rotateX: 0,
                        rotateY: 0,
                        scale: 1,
                        transition: {
                            damping: 30,
                            delay: 0,
                            duration: 0.2,
                            ease: [0.27, 0, 0.51, 1],
                            mass: 1,
                            stiffness: 400,
                            type: "tween"
                        },
                        x: "0px",
                        y: "0px"
                    },
                    exit: {
                        opacity: 0,
                        rotate: 0,
                        rotate3d: false,
                        rotateX: 0,
                        rotateY: 0,
                        scale: 1,
                        transition: {
                            damping: 30,
                            delay: 0.2,
                            duration: 0.2,
                            ease: [0.27, 0, 0.51, 1],
                            mass: 1,
                            stiffness: 400,
                            type: "tween"
                        },
                        x: "0px",
                        y: "0px"
                    }
                },
                routes: {}
            }
        })

        // We don't want the initial render to immediately have to suspend.
        await rootPreload
        return page
    }

    const isBrowser = typeof document !== "undefined"
    if (isBrowser) {
        window.__framer_importFromPackage = (packageAndFilename, exportIdentifier) => () => {
            return React.createElement(Framer.ErrorPlaceholder, {
                error: 'Package component not supported: "' + exportIdentifier + '" in "' + packageAndFilename + '"'
            })
        }

        window.__framer_events = window.__framer_events || []

        // Initialize lazy modules cache for hydration
        Framer.initLazyModulesCache()

        // Fallback support for stack gaps
        Framer.installFlexboxGapWorkaroundIfNeeded()

        const container = document.getElementById("main")
        // We know that #main is parsed before this script, so we don't need to wait for DOMContentLoaded or similar events.
        if (container) {
            if ("framerHydrateV2"in container.dataset)
                main(true, container)
            else
                main(false, container)
        } else {
            console.error("Container element #main not found")
        }
    }

    function track() {
        if (!isBrowser)
            return
        window.__framer_events.push(arguments)
    }

    async function main(shouldHydrate, container) {
        function handleError(error, errorInfo, recoverable=true) {
            if (error.caught || window.__framer_hadFatalError)
                return
            // we already logged it

            const componentStack = errorInfo?.componentStack
            if (recoverable) {
                console.warn("Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:\n", error, componentStack)
                // we only want to collect 1%, because this can be quite noisy (floods the data pipeline)
                if (Math.random() > 0.01)
                    return
            } else {
                console.error("Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:\n", error, componentStack)
            }
            track(recoverable ? "published_site_load_recoverable_error" : "published_site_load_error", {
                message: String(error),
                componentStack,
                // componentStack is more useful
                stack: componentStack ? undefined : error instanceof Error && typeof error.stack === "string" ? error.stack : null,
            })
        }

        try {
            let routeId, localeId, pathVariables, breakpoints
            if (shouldHydrate) {
                const routeData = JSON.parse(container.dataset["framerHydrateV2"])
                routeId = routeData.routeId
                localeId = routeData.localeId
                pathVariables = routeData.pathVariables
                breakpoints = routeData.breakpoints

                routeId = Framer.patchRoutesForABTesting(routes, routeId)
                // Prioritize optimized route id to avoid flickering in browsers not supporting the server-timing header (Safari older than 16.4)
            } else {
                Framer.patchRoutesForABTesting(routes, undefined)
                // This must happen before inferInitialRouteFromPath

                const routeData = Framer.inferInitialRouteFromPath(routes, decodeURIComponent(location.pathname), true, locales)
                routeId = routeData.routeId
                localeId = routeData.localeId
                pathVariables = routeData.pathVariables

            }

            const pagePromise = getPageRoot({
                routeId,
                localeId,
                pathVariables
            })

            if (typeof window !== "undefined") {
                void (async () => {
                    const route = routes[routeId]

                    const defaultLocaleId = "default"
                    const framerLocale = locales.find( ({id}) => !localeId ? id === defaultLocaleId : id === localeId).code

                    let collectionItemId = null
                    if (route?.collectionId && collectionUtils) {
                        const utils = await collectionUtils[route.collectionId]?.()
                        const [slug] = Object.values(pathVariables)
                        if (utils && typeof slug === "string") {
                            collectionItemId = (await utils.getRecordIdBySlug(slug, framerLocale || undefined)) ?? null
                        }
                    }

                    const resolvedDateTimeOptions = Intl.DateTimeFormat().resolvedOptions()
                    const timezone = resolvedDateTimeOptions.timeZone
                    const locale = resolvedDateTimeOptions.locale

                    // wait for the page to be activated before sending the pageview event
                    // https://developer.chrome.com/docs/web-platform/prerender-pages#impact-on-analytics
                    await new Promise( (resolve) => {
                        if (document.prerendering) {
                            document.addEventListener("prerenderingchange", resolve, {
                                once: true
                            })
                        } else {
                            resolve()
                        }
                    }
                    )

                    window.__framer_events.push(["published_site_pageview", {
                        framerSiteId: framerSiteId ?? null,
                        version: 2,
                        routePath: route?.path || "/",
                        collectionItemId,
                        framerLocale: framerLocale || null,
                        webPageId: route?.abTestingVariantId ?? routeId,
                        abTestId: route?.abTestId,
                        referrer: document.referrer || null,
                        url: window.location.href,
                        hostname: window.location.hostname || null,
                        pathname: window.location.pathname || null,
                        hash: window.location.hash || null,
                        search: window.location.search || null,
                        timezone,
                        locale,
                    }, "eager"])

                    // Yield to avoid blocking the main thread with the user code
                    await Framer.yieldToMain({
                        priority: "background",
                        ensureContinueBeforeUnload: true,
                        continueAfter: "paint"
                    })

                    document.dispatchEvent(new CustomEvent("framer:pageview",{
                        detail: {
                            framerLocale: framerLocale || null
                        }
                    }))
                }
                )()
            }

            const page = await pagePromise
            if (shouldHydrate) {

                Framer.withPerformanceMarks("framer-rewrite-breakpoints", () => {
                    Framer.removeHiddenBreakpointLayersV2(breakpoints)
                    window.__framer_onRewriteBreakpoints?.(breakpoints)
                }
                )

                const startTransition = React.startTransition
                startTransition( () => {
                    Framer.markHydrationStart()
                    if (true)
                        Framer.turnOffReactEventHandling()
                    ReactDOM.hydrateRoot(container, page, {
                        onRecoverableError: handleError
                    })
                }
                )
            } else {

                ReactDOM.createRoot(container, {
                    onRecoverableError: handleError
                }).render(page)
            }
        } catch (error) {
            handleError(error, undefined, false)
            throw error
        }
    }

</script>
