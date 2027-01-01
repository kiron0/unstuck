#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> heights(n);
    for (int& height : heights) cin >> height;
    int total = accumulate(heights.begin(), heights.end(), 0);

    vector<int> best(total + 1, -1);
    best[0] = 0;
    int used = 0;
    for (int h : heights) {
        vector<int> next = best;
        for (int d = 0; d <= used; d++) {
            if (best[d] < 0) continue;
            next[d + h] = max(next[d + h], best[d]);
            int apart = abs(d - h);
            next[apart] = max(next[apart], best[d] + min(d, h));
        }
        best = next;
        used += h;
    }
    cout << best[0] << "\n";
}
