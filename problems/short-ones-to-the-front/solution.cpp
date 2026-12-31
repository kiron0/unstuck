#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, mark, first;
    cin >> n >> mark >> first;
    vector<int> heights(n + 1), next(n + 1);
    for (int i = 1; i <= n; i++) cin >> heights[i];
    for (int i = 1; i <= n; i++) cin >> next[i];

    int start = 0, tall = 0;
    int *shortEnd = &start, *tallEnd = &tall;
    for (int child = first; child != 0; child = next[child]) {
        int *&end = heights[child] < mark ? shortEnd : tallEnd;
        *end = child;
        end = &next[child];
    }
    *tallEnd = 0;
    *shortEnd = tall;

    cout << start << '\n';
    for (int i = 1; i <= n; i++) cout << next[i] << (i < n ? ' ' : '\n');
}
