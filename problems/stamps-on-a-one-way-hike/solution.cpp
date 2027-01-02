#include <algorithm>
#include <array>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string stamps;
    cin >> n >> m >> stamps;
    vector<vector<int>> after(n);
    vector<int> waiting(n), order;
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        after[a - 1].push_back(b - 1);
        waiting[b - 1]++;
    }
    for (int hut = 0; hut < n; hut++) {
        if (waiting[hut] == 0) order.push_back(hut);
    }
    vector<array<int, 26>> best(n);
    int answer = 0;
    for (size_t i = 0; i < order.size(); i++) {
        int hut = order[i];
        answer = max(answer, ++best[hut][stamps[hut] - 'a']);
        for (int next : after[hut]) {
            for (int letter = 0; letter < 26; letter++) best[next][letter] = max(best[next][letter], best[hut][letter]);
            if (--waiting[next] == 0) order.push_back(next);
        }
    }
    cout << (int(order.size()) == n ? answer : -1) << "\n";
}
