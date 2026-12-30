#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> trees(n), steps(n, -1), waiting;
    for (int &tree : trees) cin >> tree;
    for (int i = 0; i < 2 * n; i++) {
        int tree = trees[i % n];
        while (!waiting.empty() && trees[waiting.back()] < tree) {
            steps[waiting.back()] = i - waiting.back();
            waiting.pop_back();
        }
        if (i < n) waiting.push_back(i);
    }
    for (int i = 0; i < n; i++) cout << steps[i] << (i + 1 < n ? ' ' : '\n');
}
