#include <algorithm>
#include <iostream>
#include <queue>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    priority_queue<long long> heap;
    long long quietest = 4000000000LL;
    for (int i = 0; i < n; i++) {
        long long volume;
        cin >> volume;
        if (volume % 2) volume *= 2;
        quietest = min(quietest, volume);
        heap.push(volume);
    }
    long long best = heap.top() - quietest;
    while (heap.top() % 2 == 0) {
        long long volume = heap.top() / 2;
        heap.pop();
        heap.push(volume);
        quietest = min(quietest, volume);
        best = min(best, heap.top() - quietest);
    }
    cout << best << "\n";
}
