#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 2>> ways(2);
    vector<int> least(2, INT_MAX);
    ways.reserve(30 * n + 2);
    least.reserve(30 * n + 2);
    for (int i = 0; i < n; i++) {
        int slide;
        cin >> slide;
        int place = 1;
        least[place] = min(least[place], slide);
        for (int digit = 29; digit >= 0; digit--) {
            int way = slide >> digit & 1;
            if (!ways[place][way]) {
                ways[place][way] = int(ways.size());
                ways.push_back({0, 0});
                least.push_back(INT_MAX);
            }
            place = ways[place][way];
            least[place] = min(least[place], slide);
        }
    }
    while (q--) {
        int slide, limit;
        cin >> slide >> limit;
        if (least[1] > limit) {
            cout << -1 << '\n';
            continue;
        }
        int place = 1, light = 0;
        for (int digit = 29; digit >= 0; digit--) {
            int same = slide >> digit & 1;
            int opposite = ways[place][1 - same];
            if (opposite && least[opposite] <= limit) {
                light |= 1 << digit;
                place = opposite;
            } else {
                place = ways[place][same];
            }
        }
        cout << light << '\n';
    }
}
