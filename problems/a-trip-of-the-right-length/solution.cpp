#include <algorithm>
#include <climits>
#include <deque>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, shortest, longest;
    cin >> n >> shortest >> longest;
    vector<long long> totals(n + 1);
    for (int i = 1; i <= n; i++) {
        cin >> totals[i];
        totals[i] += totals[i - 1];
    }

    deque<int> starts;
    long long best = LLONG_MIN;
    for (int end = shortest; end <= n; end++) {
        int start = end - shortest;
        while (!starts.empty() && totals[starts.back()] >= totals[start]) starts.pop_back();
        starts.push_back(start);
        if (starts.front() < end - longest) starts.pop_front();
        best = max(best, totals[end] - totals[starts.front()]);
    }
    cout << best << "\n";
}
