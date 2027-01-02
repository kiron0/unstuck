#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, first;
    cin >> n >> first;
    vector<int> heights(n + 1), next(n + 1);
    for (int i = 1; i <= n; i++) cin >> heights[i];
    for (int i = 1; i <= n; i++) cin >> next[i];
    int last = 0;
    while (first != 0) {
        int following = exchange(next[first], last);
        last = exchange(first, following);
    }
    int kept = 0, highest = 0;
    while (last != 0) {
        int before = next[last];
        if (heights[last] >= highest) {
            highest = heights[last];
            next[last] = exchange(kept, last);
        }
        last = before;
    }
    for (int i = kept; i != 0; i = next[i]) cout << i << (next[i] ? " " : "\n");
}
