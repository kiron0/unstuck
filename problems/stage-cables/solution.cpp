#include <bits/stdc++.h>
using namespace std;

struct Cable {
    long long x1, y1, x2, y2;
};

int side(const Cable& c, long long x, long long y) {
    long long turn = (c.x2 - c.x1) * (y - c.y1) - (c.y2 - c.y1) * (x - c.x1);
    return (turn > 0) - (turn < 0);
}

bool reaches(const Cable& p, const Cable& q) {
    return side(p, q.x1, q.y1) * side(p, q.x2, q.y2) <= 0;
}

bool overlap(long long a, long long b, long long c, long long d) {
    return max(min(a, b), min(c, d)) <= min(max(a, b), max(c, d));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<Cable> cables(n);
    for (auto& [x1, y1, x2, y2] : cables) cin >> x1 >> y1 >> x2 >> y2;

    int pairs = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            const Cable &p = cables[i], &q = cables[j];
            pairs += overlap(p.x1, p.x2, q.x1, q.x2) && overlap(p.y1, p.y2, q.y1, q.y2) && reaches(p, q) && reaches(q, p);
        }
    }

    cout << pairs << '\n';
}
