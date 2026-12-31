#include <bits/stdc++.h>
using namespace std;

int h, w, best;
vector<int> heights;

void lay(int tiles) {
    if (tiles >= best) return;
    auto start = min_element(heights.begin(), heights.end());
    int low = *start;
    if (low == h) {
        best = tiles;
        return;
    }
    auto end = start;
    while (end != heights.end() && *end == low) end++;
    for (int size = min(int(end - start), h - low); size > 0; size--) {
        fill(start, start + size, low + size);
        lay(tiles + 1);
        fill(start, start + size, low);
    }
}

int main() {
    cin >> h >> w;
    best = h * w;
    heights.assign(w, 0);
    lay(0);
    cout << best << '\n';
}
