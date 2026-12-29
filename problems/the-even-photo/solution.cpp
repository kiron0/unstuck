#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int k;
    cin >> k;
    vector<vector<int>> groups(k);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> heap;
    int tallest = 0;
    for (int i = 0; i < k; i++) {
        int amount;
        cin >> amount;
        groups[i].resize(amount);
        for (int& height : groups[i]) cin >> height;
        heap.push({groups[i][0], i});
        tallest = max(tallest, groups[i][0]);
    }

    vector<size_t> sent(k, 1);
    int from = 0, to = INT_MAX;
    while (true) {
        auto [shortest, group] = heap.top();
        heap.pop();
        if (tallest - shortest < to - from) {
            from = shortest;
            to = tallest;
        }
        if (sent[group] == groups[group].size()) break;
        int height = groups[group][sent[group]++];
        heap.push({height, group});
        tallest = max(tallest, height);
    }
    cout << from << ' ' << to << '\n';
}
