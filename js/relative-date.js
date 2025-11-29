<script data-relative-date-script="global">
    !function() {
        var c = new Map;
        function p(e, t, n) {
            let r = [n, {
                numeric: t,
                style: e
            }]
              , o = JSON.stringify(r)
              , s = c.get(o);
            if (s)
                return s;
            let i = new Intl.RelativeTimeFormat(...r);
            return c.set(o, i),
            i
        }
        function D(e, t, n, a, r, o, s) {
            let i = U(e, t, n)
              , d = F(e, t, i)
              , u = p(a, r, s).format(d, i);
            return o ? R(u) : u
        }
        function R(e) {
            return e.charAt(0).toUpperCase() + e.slice(1)
        }
        function U(e, t, n) {
            if (n !== "auto")
                return n;
            let a = T(e, t);
            if (Math.abs(a) <= 7)
                return "day";
            let r = g(e, t);
            if (Math.abs(r) <= 4)
                return "week";
            let o = v(e, t);
            return Math.abs(o) <= 12 ? "month" : "year"
        }
        var h = 1e3
          , y = 6e4
          , C = 36e5
          , M = 864e5
          , w = 6048e5;
        function F(e, t, n) {
            let a = e.getTime() - t.getTime();
            switch (n) {
            case "second":
                return Math.trunc(a / h);
            case "minute":
                return Math.trunc(a / y);
            case "hour":
                return Math.trunc(a / C);
            case "day":
                return T(e, t);
            case "week":
                return g(e, t);
            case "month":
                return v(e, t);
            case "quarter":
                return _(e, t);
            case "year":
                return x(e, t)
            }
            let r = n
        }
        function l(e) {
            let t = new Date(e);
            return t.setUTCHours(0, 0, 0, 0),
            t
        }
        function T(e, t) {
            let n = l(e).getTime()
              , a = l(t).getTime();
            return Math.round((n - a) / M)
        }
        function f(e) {
            let t = new Date(e)
              , n = t.getUTCDay()
              , a = (n < 1 ? 7 : 0) + n - 1;
            return t.setUTCDate(t.getUTCDate() - a),
            t.setUTCHours(0, 0, 0, 0),
            t
        }
        function g(e, t) {
            let n = f(e).getTime()
              , a = f(t).getTime();
            return Math.round((n - a) / w)
        }
        function v(e, t) {
            let n = e.getUTCFullYear() - t.getUTCFullYear()
              , a = e.getUTCMonth() - t.getUTCMonth();
            return n * 12 + a
        }
        function m(e) {
            let t = e.getUTCMonth();
            return Math.trunc(t / 3)
        }
        function _(e, t) {
            let n = e.getUTCFullYear() - t.getUTCFullYear()
              , a = m(e) - m(t);
            return n * 4 + a
        }
        function x(e, t) {
            return e.getUTCFullYear() - t.getUTCFullYear()
        }
        window.__framer_formatRelativeDate = D;
    }()
</script>
