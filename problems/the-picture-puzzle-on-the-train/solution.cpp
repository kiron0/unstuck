#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const vector<vector<int>> beside = {{1, 4}, {0, 2, 5}, {1, 3, 6}, {2, 7}, {0, 5}, {1, 4, 6}, {2, 5, 7}, {3, 6}};
    unordered_map<string, int> slides = {{"12345670", 0}};
    queue<string> waiting;
    waiting.push("12345670");
    while (!waiting.empty()) {
        string tray = waiting.front();
        waiting.pop();
        int steps = slides[tray];
        size_t gap = tray.find('0');
        for (int place : beside[gap]) {
            swap(tray[gap], tray[place]);
            if (slides.emplace(tray, steps + 1).second) waiting.push(tray);
            swap(tray[gap], tray[place]);
        }
    }
    int q;
    cin >> q;
    while (q--) {
        string tray(8, '0');
        for (char &tile : tray) cin >> tile;
        auto found = slides.find(tray);
        cout << (found == slides.end() ? -1 : found->second) << '\n';
    }
}
