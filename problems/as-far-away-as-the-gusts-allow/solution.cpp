#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

struct Gust {
    long long x, y;

    bool lower() const {
        return y < 0 || (y == 0 && x < 0);
    }

    bool operator<(const Gust& other) const {
        if (lower() != other.lower()) return other.lower();
        return x * other.y - y * other.x > 0;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Gust> gusts(n);
    for (Gust& gust : gusts) cin >> gust.x >> gust.y;
    sort(gusts.begin(), gusts.end());

    long long farthest = 0;
    for (int start = 0; start < n; start++) {
        long long x = 0, y = 0;
        for (int count = 0; count < n; count++) {
            const Gust& gust = gusts[(start + count) % n];
            x += gust.x;
            y += gust.y;
            farthest = max(farthest, x * x + y * y);
        }
    }
    cout << farthest << "\n";
}
