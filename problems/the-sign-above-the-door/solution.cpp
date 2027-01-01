#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, door;
    cin >> n >> door;
    vector<long long> heights(n + 2);
    for (int i = 1; i <= n; i++) cin >> heights[i];
    int first = door, last = door;
    long long lowest = heights[door], best = lowest;
    while (last - first + 1 < n) {
        if (heights[first - 1] > heights[last + 1]) lowest = min(lowest, heights[--first]);
        else lowest = min(lowest, heights[++last]);
        best = max(best, lowest * (last - first + 1));
    }
    cout << best << "\n";
}
