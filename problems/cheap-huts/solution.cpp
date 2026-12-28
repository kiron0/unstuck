#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<long long> total(n + 1, -1);
    total[0] = 0;
    deque<int> queue = {0};
    for (int hut = 1; hut <= n; hut++) {
        int price;
        cin >> price;
        if (!queue.empty() && queue.front() < hut - k) queue.pop_front();
        if (price < 0 || queue.empty()) continue;

        total[hut] = total[queue.front()] + price;
        while (!queue.empty() && total[queue.back()] >= total[hut]) queue.pop_back();
        queue.push_back(hut);
    }

    cout << total[n] << '\n';
}
